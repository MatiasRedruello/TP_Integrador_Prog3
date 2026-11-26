import { fileURLToPath } from "url";
import { dirname, join } from "path";

// 1. Obtenemos la ruta absoluta de ESTE archivo (utils/index.js)
const __filename = fileURLToPath(import.meta.url);

// 2. Obtenemos el directorio de este archivo (queda en .../src/utils)
const currentDir = dirname(__filename);

// 3. Subimos dos niveles (../../) para llegar a la raíz del proyecto (TP_integradorBack)
const __dirname = join(currentDir, "../../");

// Exportamos las variables
export { __dirname, join };

/*========
NOTA: modifique esto asi porque no levantaba el servidor, no me reconocia __dirname
=========*/