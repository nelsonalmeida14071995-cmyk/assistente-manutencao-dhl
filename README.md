
Assistente de Manutenção DHL - Expo Offline (ready to build)
----------------------------------------------------------

1) Extraia este projeto em uma pasta no seu Windows.
2) Instale Node.js (>=16) e Git.
3) Abra PowerShell dentro da pasta e execute:
   npm install -g expo-cli eas-cli
   npm install
4) (Opcional) Verifique que o arquivo assets/database.json existe com seus dados.
5) Faça login no expo/eas:
   expo login
   eas login
6) Inicie o build (gera um APK):
   eas build --platform android --profile preview
7) Quando o build terminar, baixe o APK pelo link exibido ou pelo dashboard expo.dev e instale no seu Android.

Obs: O app é totalmente offline e usa o arquivo assets/database.json como base de falhas.
