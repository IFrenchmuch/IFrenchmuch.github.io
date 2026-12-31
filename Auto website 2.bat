@echo off
title Tannen website updates, second PC
cd /d "%~dp0"
set "HERE=%CD:\=/%"
set "ZIP=MinGit-2.56.0.4-64-bit.zip"
set "SUM=e3bf78351fe777fba47ddee5950082f8a98bb0f02604fdc7ba3ee2cb68ffa877"
echo This window counts the games Tannen plays on this PC and sends the count to the website every 5 minutes.
echo Keep it open. Closing it stops the updates. What happened last: website2-log.txt
echo.
if not exist website-count.ps1 echo website-count.ps1 is missing > website2-log.txt & goto stop
if exist git\cmd\git.exe goto haveg
echo Downloading Git from its official page on GitHub...
curl -L --fail --retry 5 -o "%ZIP%" "https://github.com/git-for-windows/git/releases/download/v2.56.0.windows.4/%ZIP%"
if errorlevel 1 echo %date% %time% Git download failed > website2-log.txt & goto stop
certutil -hashfile "%ZIP%" SHA256 | findstr /i /c:"%SUM%" > nul
if errorlevel 1 echo %date% %time% Git file did not match its checksum, not used > website2-log.txt & goto stop
mkdir git
tar -xf "%ZIP%" -C git
if not exist git\cmd\git.exe echo %date% %time% Git did not unpack > website2-log.txt & goto stop
:haveg
set "PATH=%~dp0git\cmd;%~dp0git\usr\bin;%PATH%"
if not exist website-key2 mkdir website-key2
if exist website-key2\tannen goto havek
set "KG=%~dp0git\usr\bin\ssh-keygen.exe"
if not exist "%KG%" set "KG=%SystemRoot%\System32\OpenSSH\ssh-keygen.exe"
if not exist "%KG%" echo %date% %time% no key maker found on this PC > website2-log.txt & goto stop
"%KG%" -q -t ed25519 -N "" -C "Tannen second PC" -f website-key2\tannen
if not exist website-key2\tannen echo %date% %time% key was not made > website2-log.txt & goto stop
:havek
copy /y website-key2\tannen.pub "website key 2 to add on GitHub.txt" > nul
> website-key2\known_hosts echo github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl
set GIT_TERMINAL_PROMPT=0
set GIT_SSH_COMMAND=ssh -i "%HERE%/website-key2/tannen" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 -o StrictHostKeyChecking=yes -o UserKnownHostsFile="%HERE%/website-key2/known_hosts"
if exist website2\.git goto haver
git init -q website2
git -C website2 symbolic-ref HEAD refs/heads/live2
git -C website2 config user.name "Tannen second PC"
git -C website2 config user.email "IFrenchmuch@users.noreply.github.com"
git -C website2 config core.autocrlf false
git -C website2 remote add origin git@github.com:IFrenchmuch/ifrenchmuch.github.io.git
:haver
:again
powershell -NoProfile -ExecutionPolicy Bypass -File website-count.ps1
if errorlevel 1 goto wait
git -C website2 add second-pc.json
git -C website2 rev-parse -q --verify HEAD > nul 2>&1
if errorlevel 1 goto first
git -C website2 commit -q --amend --allow-empty -m "Latest numbers from the second PC" > website2-error.txt 2>&1
goto send
:first
git -C website2 commit -q -m "Latest numbers from the second PC" > website2-error.txt 2>&1
:send
git -C website2 push -q --force origin live2 >> website2-error.txt 2>&1
if errorlevel 1 goto bad
echo %date% %time% sent > website2-log.txt
echo %time% sent
:wait
ping -n 301 127.0.0.1 > nul
goto again
:bad
echo %date% %time% not sent, trying again in 30 seconds, see website2-error.txt > website2-log.txt
echo %time% not sent yet. GitHub may still need the key. Trying again in 30 seconds.
ping -n 31 127.0.0.1 > nul
goto again
:stop
type website2-log.txt
pause
