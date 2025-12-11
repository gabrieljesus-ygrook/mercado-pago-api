# ============================
# 1. Imagem base
# ============================
FROM node:20-alpine

# ============================
# 2. Diretório de trabalho
# ============================
WORKDIR /app

# ============================
# 3. Copiar package.json primeiro (cache melhor)
# ============================
COPY package*.json ./

# ============================
# 4. Instalar dependências
# ============================
RUN npm install --production

# ============================
# 5. Copiar restante do projeto
# ============================
COPY . .

# ============================
# 6. Expor porta
# ============================
EXPOSE 3000

# ============================
# 7. Variáveis de ambiente (pode sobrescrever no docker run)
# ============================
ENV PORT=3000

# ============================
# 8. Iniciar aplicação
# ============================
CMD ["node", "src/server.js"]
