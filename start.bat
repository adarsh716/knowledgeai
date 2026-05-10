@echo off
REM KnowledgeAI Quick Start Script for Windows

echo.
echo 🚀 Starting KnowledgeAI in mock mode...
echo.
echo 📦 Installing dependencies...
call npm install

echo.
echo 🎭 Starting dev server...
echo.
echo ✅ App will be available at: http://localhost:3000
echo.
echo 📋 Testing Checklist:
echo   • Landing page with gradient hero
echo   • Signup/Login with demo credentials
echo   • Dashboard with sample docs ^& chats
echo   • Upload page with progress simulation
echo   • Documents grid with delete
echo   • Chat interface with mock responses
echo   • Responsive mobile menu
echo   • Dark theme consistency
echo.
echo 📖 See TESTING.md for detailed testing guide
echo.

call npm run dev
pause
