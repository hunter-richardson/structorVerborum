#!/bin/sh

command sudo apt-get -y install secure-delete || exit
command git checkout --orphan gh-pages || exit
command npm run build || exit
command git --work-tree build add --all || exit
command git --work-tree commit -m 'expedire' || exit
builtin printf 'Successu collectust\nInceptust expediri\n'
command git push origin HEAD:gh-pages --force --verbose || exit
command srm -dfrv -ll build
command git checkout -f princeps || exit
command git branch -D gh-pages || exit
builtin printf 'Expeditust successu\n'
