# Place names

`places.txt` contains the `nameascii` column, in source order, from
[Natural Earth, Populated Places, 1:10m, simple, v5.1.2](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/).
The geographic data is [public domain](https://www.naturalearthdata.com/about/terms-of-use/).
The selection includes cities and towns and is not a complete gazetteer.

Training lowercases, strips combining marks, replaces runs of non-letters with
spaces, trims, removes blanks and duplicates, then sorts. Each distinct spelling
counts once, regardless of population. This simplifies the alphabet at the cost
of conflating some spellings and losing local scripts and accents.

`npm run train` regenerates the weights and training statistics from this file.
The first checkpoint contains random weights. Each subsequent checkpoint is
one more pass through the same training names. The loss is training loss, not
a measure of performance on unseen data.
