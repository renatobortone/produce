# Dockerfile
FROM apify/actor-node-puppeteer-chrome:18-24.22.2

# Cria usuário não-root
# RUN addgroup -S app && adduser -S app -G app

WORKDIR /app
USER root

RUN apt install -y xvfb

# Instala deps de produção
COPY package*.json ./
RUN npm i
# RUN npm ci --omit=dev

# Copia código
COPY . .

# Variáveis padrão (ajuste se quiser)
ENV NODE_ENV=production

# Se seu app aceita sinais para terminar com segurança, o docker trata SIGTERM/SIGINT.
# Dica: trate graceful shutdown no worker.

# (Opcional) Healthcheck simples: se precisar, substitua por um script real que valide o estado.
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD node -e "process.exit(0)"

# Comando padrão (ajuste p/ seu entrypoint)
CMD ["node", "src/app.js"]