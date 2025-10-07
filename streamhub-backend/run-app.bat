@echo off
echo Starting StreamHub Spring Boot Application...
echo.

REM Try to find Maven in common locations
set MAVEN_HOME=C:\Program Files\Apache\maven
if exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Found Maven at %MAVEN_HOME%
    "%MAVEN_HOME%\bin\mvn.cmd" spring-boot:run
    goto :end
)

set MAVEN_HOME=C:\apache-maven
if exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Found Maven at %MAVEN_HOME%
    "%MAVEN_HOME%\bin\mvn.cmd" spring-boot:run
    goto :end
)

REM Try to find Maven in PATH
mvn --version >nul 2>&1
if %errorlevel% == 0 (
    echo Found Maven in PATH
    mvn spring-boot:run
    goto :end
)

echo Maven not found. Please install Maven or use STS/Eclipse to run the application.
echo.
echo Instructions:
echo 1. Open STS/Eclipse
echo 2. File -> Import -> Existing Maven Projects
echo 3. Browse to this folder
echo 4. Select the project and click Finish
echo 5. Right-click project -> Run As -> Spring Boot App
echo.
pause

:end
