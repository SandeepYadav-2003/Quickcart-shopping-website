@echo off
echo ===================================================
echo   QuickCart - PHP Development Server Starter
echo ===================================================
echo.
set PHP_PATH="%USERPROFILE%\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.3_Microsoft.Winget.Source_8wekyb3d8bbwe\php.exe"

if exist %PHP_PATH% (
    echo [INFO] Found PHP at %PHP_PATH%
    echo [INFO] Starting PHP Server on http://localhost:8000
    echo [INFO] Press Ctrl+C in this terminal window to stop the server.
    echo.
    echo Opening browser at http://localhost:8000 ...
    start http://localhost:8000
    %PHP_PATH% -S localhost:8000
) else (
    echo [ERROR] PHP executable was not found.
    echo.
    pause
)
