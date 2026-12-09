import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { readFile } from 'fs/promises';

// Lê o arquivo de credenciais
const serviceAccount = JSON.parse(
  await readFile(new URL('./serviceAccountKey.json', import.meta.url))
);

// Inicializa o app com a credencial modular
const app = initializeApp({
  credential: cert(serviceAccount)
});

const uid = 'MTkOfRRZgqMb13UfgaUKHbNbnal2';

try {
  await getAuth(app).setCustomUserClaims(uid, { admin: true });
  console.log('✅ Usuário master criado com sucesso!');
  process.exit(0);
} catch (error) {
  console.error('❌ Erro:', error);
  process.exit(1);
}