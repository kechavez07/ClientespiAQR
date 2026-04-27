#!/bin/bash

# Script para configurar y ejecutar la aplicación de conversión

echo "🚀 Inicializando aplicación..."

# Limpiar caché
echo "🧹 Limpiando caché..."
npm cache clean --force

# Instalar dependencias nuevamente
echo "📦 Instalando dependencias..."
npm install

# Iniciar el proyecto
echo "✨ Iniciando Expo..."
npm start
