import { mkdir, readFile, writeFile } from "fs/promises";

const openapi = JSON.parse(
  await readFile(new URL("../openapi.json", import.meta.url), "utf-8")
);

const targetDirectory = "src/lib/spotify/model";

async function generateSpotifyClient() {
  console.log("\nLaunched generate-spotify-client script");
  console.log("Generating Spotify client from OpenApi spec file...\n");
  await mkdir(targetDirectory, { recursive: true });

  const schemas = openapi.components.schemas;
  const typesToGenerate = Object.keys(schemas);

  for (const typeName of typesToGenerate) {
    const typeSchema = schemas[typeName];
    await generateType(typeName, typeSchema);
  }
}

async function generateType(typeName, typeSchema) {
  console.log(`Generating type ${typeName}...`);

  const generatedCode = getGeneratedCode(typeName, typeSchema);

  await writeFile(`${targetDirectory}/${typeName}.ts`, generatedCode);
}

function getReferencedTypeName(ref) {
  return ref.split("/").pop();
}

function getGeneratedCode(typeName, typeSchema) {
  const imports = new Set();
  const generatedType = getGeneratedType(typeSchema, imports, typeName);

  const importStatements = Array.from(imports)
    .map((importedType) => `import { ${importedType} } from "./${importedType}";`)
    .join("\n");

  const header = importStatements ? `${importStatements}\n\n` : "";

  return `${header}export type ${typeName} = ${generatedType};\n`;
}

function getGeneratedType(typeSchema, imports, currentTypeName) {
  if (!typeSchema) {
    return "unknown";
  }

  if (typeSchema.$ref) {
    const referencedType = getReferencedTypeName(typeSchema.$ref);
    if (referencedType && referencedType !== currentTypeName) {
      imports.add(referencedType);
    }
    return referencedType || "unknown";
  }

  if (Array.isArray(typeSchema.allOf)) {
    const memberTypes = typeSchema.allOf.map((subSchema) =>
      getGeneratedType(subSchema, imports, currentTypeName)
    );
    return memberTypes.join(" & ");
  }

  if (Array.isArray(typeSchema.oneOf)) {
    const memberTypes = typeSchema.oneOf.map((subSchema) =>
      getGeneratedType(subSchema, imports, currentTypeName)
    );
    return `(${memberTypes.join(" | ")})`;
  }

  if (Array.isArray(typeSchema.enum) && typeSchema.enum.length > 0) {
    return typeSchema.enum
      .map((enumValue) =>
        typeof enumValue === "string" ? `"${enumValue}"` : String(enumValue)
      )
      .join(" | ");
  }

  switch (typeSchema.type) {
    case "number":
    case "integer":
      return "number";
    case "string":
      return "string";
    case "boolean":
      return "boolean";
    case "array": {
      if (!typeSchema.items) {
        return "unknown[]";
      }

      const itemType = getGeneratedType(typeSchema.items, imports, currentTypeName);
      const needsParentheses =
        !itemType.startsWith("(") &&
        (itemType.includes(" | ") || itemType.includes(" & "));

      return needsParentheses ? `(${itemType})[]` : `${itemType}[]`;
    }
    case "object": {
      if (!typeSchema.properties) {
        return "unknown";
      }

      const requiredFields = new Set(typeSchema.required ?? []);
      const entries = Object.entries(typeSchema.properties).map(
        ([key, propSchema]) => {
          const optionalToken = requiredFields.has(key) ? "" : "?";
          const propType = getGeneratedType(propSchema, imports, currentTypeName);
          return `  ${key}${optionalToken}: ${propType};`;
        }
      );

      return `{\n${entries.join("\n")}\n}`;
    }
    default:
      return "unknown";
  }
}

generateSpotifyClient();