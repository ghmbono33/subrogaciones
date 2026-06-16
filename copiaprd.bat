call npm run build
xcopy dist l:\puestosprl /E /I /Y
xcopy dist m:\puestosprl /E /I /Y
@echo off
echo ¿Desea copiar ASP a PRD? (S/N)
set /p answer=

if /i "%answer%"=="S" (
    copy l:\puestosprl\asp\*.asp m:\puestosprl\asp\
    echo Copia realizada correctamente.
) else (
    echo No se realizará la copia.
)
