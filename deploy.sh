#!/bin/sh

BUILD_STAGE=${1:-dev}

if [ ${BUILD_STAGE} = "dev" -o ${BUILD_STAGE} = "prod" ];
then
  echo "Start Deploy..."
  echo "Build stage is ${BUILD_STAGE}"
else
  echo "ERROR: stage not correct!"
  exit 1
fi

if [ ${BUILD_STAGE} = "dev" ];
then 
  # 개발서버 배포 디렉토리
  DEPLOY_PATH=/root/app
else
  DEPLOY_PATH=./deploy/app
fi


if [ ${DEPLOY_PATH} ];
then
  echo "Deploy path is ${DEPLOY_PATH}"
  mkdir ${DEPLOY_PATH} -p
else
  echo "ERROR: deploy path not correct!"
  exit 1
fi

echo "install..."
npm ci
if [ $? -eq 0 ];then
  echo "install successfully!"
else
  echo "install failed!"
  exit 1
fi

echo "build..."
npm run build:${BUILD_STAGE}

if [ $? -eq 0 ];then
  echo "build successfully!"
else
  echo "build failed!"
  exit 1
fi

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
cp -rf ./node_modules/@img ${DEPLOY_PATH}/node_modules/@img


if [ ${BUILD_STAGE} = "dev" ];
then

  # pm2 명령어 존재 여부 확인
  if ! which pm2 > /dev/null 2>&1; then
    echo "pm2가 설치되어 있지 않습니다."
    exit 1
  fi

  # pm2 list 명령어의 출력에서 "app" 이름을 가진 프로세스를 찾습니다.
  if pm2 list | grep -q "app"; then
      echo "app 서비스가 존재합니다. 재시작합니다."
      pm2 restart app
  else
      echo "app 서비스가 존재하지 않습니다. PORT 80으로 시작합니다."
      PORT=80 pm2 start ${DEPLOY_PATH}/server.js --name "app"
  fi

else
  echo "compress deploy files..."
  tar -cvf deploy/app-${BUILD_STAGE}.tar -C deploy app
fi