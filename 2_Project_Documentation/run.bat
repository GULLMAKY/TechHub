@echo off
TITLE TechHub Local Preview
echo ===================================================
echo   TechHub - Digital Agency Project Preview
echo ===================================================
echo.
echo [1] Opening Website in default browser...
echo.

:: Navigate to the source code folder
cd ..\1_Website_Source_Code

:: Start the index file
start index.html

echo [2] Success! The project is now running.
echo.
echo Close this window to stop the preview.
echo ===================================================
pause
