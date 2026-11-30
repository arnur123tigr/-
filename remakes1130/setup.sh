#!/bin/bash
# link the shared engine into a reel folder: bash setup.sh <reel>
cd "$(dirname "$0")/$1" && for f in engine.js helpers.js lib.js record.js words.py caps.py sfx.py mix.py fonts brand tex; do ln -sfn ../_eng/$f $f; done
