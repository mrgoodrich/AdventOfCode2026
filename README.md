# AdventOfCode2026

## Run a solution
i.e.
cd D1
node first.js

## Commands to use my personal GH account for this directory (for next year):

### Set the commit identity for this repository
git config --local user.name "Matt Goodrich"
git config --local user.email "mrgoodrich"

### Create a personal SSH key
ssh-keygen -t ed25519 -C "mrgoodrich" -f ~/.ssh/id_ed25519_personal

### Upload the public key to GitHub
cat ~/.ssh/id_ed25519_personal.pub

### Permanently use the personal SSH key for this repository
git config --local core.sshCommand 'ssh -i ~/.ssh/id_ed25519_personal -o IdentitiesOnly=yes'

### Verify the key authenticates as mrgoodrich
ssh -T -i ~/.ssh/id_ed25519_personal -o IdentitiesOnly=yes git@github.com
