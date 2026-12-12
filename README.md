# Aurum Tape
## A platform for selling and sharing music beats

*Author*: Dmitriy Rochshupkin, IT-2505

*Based on the Web 1 project: Aurum Records, an independent music label*

**Aurum Tape** - platform of Aurum Records music label where users can post and buy music beats. Users can
discuss them in comments and read posts of Aurum Records' artists.

# List of routes:

`/` `/home` - Home page (index.html)

`/about` - "About" page (about.html)

`/contact` - "Contact us" page (contact.html)

`everything else` - 404 page

# How to install?

First of all, check if you have installed Node.js:

`node -v`

Then, nzip this archive and open project folder in terminal:

```bash
cd aurumtape
```

Finally, launch the server:

```bash
node server.js
```

If you see `Server is running at http://localhost:3000`,
then you launched server correctly and you can see my site in your browser!

# Using of AI

I used AI (Antigravity CLI) for routine frontend problems, like "make footer be fixed at the bottom"
or "duplicate navbar and create burger icon".

For Backend I asked AI to create resolvePublicFile function to open static files (fonts, images) correctly.