@echo off
git log -1 --format="%%H" > commit_sha.txt
git log -1 --name-only --pretty=format:"" > modified_files.txt
echo Done
