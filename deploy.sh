#!/bin/sh

BUILD_STAGE=$1
DEPLOY_PATH=/root/app

if [ ${BUILD_STAGE} = "dev" -o ${BUILD_STAGE} = "prod" ];
then
  echo "Start Deploy..."
  echo "Build stage is ${BUILD_STAGE}"
else
  echo "ERROR: stage not correct!"
  exit
fi


if [ ${DEPLOY_PATH} ];
then
  echo "Deploy path is ${DEPLOY_PATH}"
else
  echo "ERROR: deploy path not correct!"
  exit
fi

echo "install..."
npm ci

echo "build..."
npm run build:${BUILD_STAGE}

echo "delete..."
rm -rf ${DEPLOY_PATH}/*
rm -rf ${DEPLOY_PATH}/.next

echo "copy deploy files..."
cp -f ./env/.env ${DEPLOY_PATH}/.env
cp -f ./env/.env.${BUILD_STAGE} ${DEPLOY_PATH}/.env.production
cp -rf ./public ${DEPLOY_PATH}/public
cp -rf ./.next/standalone/* ${DEPLOY_PATH}/
cp -rf ./.next/standalone/.next ${DEPLOY_PATH}/.next
cp -rf ./.next/static ${DEPLOY_PATH}/.next/static
# cp -rf ./node_modules/next/dist/compiled/jest-worker ${DEPLOY_PATH}/node_modules/next/dist/compiled/jest-worker
# cp -rf ./node_modules/@img ${DEPLOY_PATH}/node_modules/@img

echo "reload server..."
pm2 restart app
# pm2 start ${DEPLOY_PATH}/server.js --name "app"
