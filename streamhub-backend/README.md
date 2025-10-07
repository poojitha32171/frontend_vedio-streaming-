# Spring Boot Project Structure for STS Import

This is a complete Spring Boot project for StreamHub video streaming platform backend.

## Project Structure:
```
streamhub-backend/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── streamhub/
│   │   │           ├── StreamHubApplication.java
│   │   │           ├── config/
│   │   │           ├── controller/
│   │   │           ├── entity/
│   │   │           ├── repository/
│   │   │           ├── service/
│   │   │           └── dto/
│   │   └── resources/
│   │       └── application.properties
│   └── test/
└── README.md
```

## How to Import in STS:
1. Open STS/Eclipse
2. File → Import
3. Existing Maven Projects
4. Browse to this folder
5. Select the project
6. Click Finish

## Prerequisites:
- Java 17+
- Maven 3.6+
- H2 Database (included - no setup required)

## Database Setup:
- H2 in-memory database is configured by default
- No additional setup required
- Database console available at: http://localhost:8080/api/h2-console
- Username: `sa`, Password: (empty)

## API Endpoints:
- Authentication: /api/auth/*
- Videos: /api/videos/*
- User Management: /api/user/*

## Features:
- JWT Authentication
- Video CRUD Operations
- User Watchlist
- Watch History
- Search & Filtering
- Analytics

