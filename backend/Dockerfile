# ==========================================
# Multi-stage Dockerfile for ApniShop Backend
# Works on Render, Railway, Koyeb, Fly.io
# ==========================================

# Stage 1: Build JAR with Maven & JDK 17
FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY src ./src
RUN mvn clean package -DskipTests -B

# Stage 2: Lightweight Runtime Image
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar
COPY uploads ./uploads

EXPOSE 8000
ENTRYPOINT ["sh", "-c", "java -Xmx350m -Xms128m -XX:+UseSerialGC -Dserver.port=${PORT:-8000} -jar app.jar"]
