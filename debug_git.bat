@echo off
echo --- GIT STATUS --- > git_debug.log
git status >> git_debug.log 2>&1
echo. >> git_debug.log
echo --- GIT REMOTE --- >> git_debug.log
git remote -v >> git_debug.log 2>&1
echo. >> git_debug.log
echo --- GIT PUSH --- >> git_debug.log
git push origin main >> git_debug.log 2>&1
