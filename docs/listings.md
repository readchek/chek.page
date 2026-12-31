# Store and launch listings

Proposed copy for the App Store, Product Hunt and the Android release page. Nothing here is published. Arya approves and pastes each one.

The aim is that a stranger understands what Chek is, and how much it can do, from one sentence and a row of screenshots. The landing page says the same thing in its hero and its Library servers section.

## The one sentence

> Chek is a free, open-source reader for books, comics and manga: open the files you own on your phone, or run its server to turn your folders into a private library you read on every device and extend with plugins.

Short form, for anywhere with room for a line:

> The open-source reader for your books, comics and manga.

## What every listing leads with

1. **Open source and self-hostable.** The apps, the reading engine and the server are on GitHub. The server is one Docker command.
2. **It works with nothing.** Your own files open offline with no account. The server is optional.
3. **Extensions.** Small WebAssembly plugins teach the server to search and read a website. The public catalog has Pepper&Carrot and Project Gutenberg classics. Anyone can write one.
4. **It connects.** Komga and Kavita libraries, OPDS readers, a documented API, and an MCP server for Claude and Codex.
5. **Quiet.** No ads, no analytics, no tracking.

Rules that hold everywhere: Android is an early beta that needs testers. Only public extension sources are named. The origin story says "wife". No claim appears that hasn't been checked against the code or the docs.

## App Store

Apple's rules shape this copy: no other platforms are named (guideline 2.3.10), and the app's own words are used, so the sample is "Sample Library" as the app calls it. The live description says "Tap Try the Demo", which matches no button in the app.

| Field            | Limit | Copy                                                                                                                                                               | Length |
| ---------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| Name             | 30    | Chek: Books & Comics                                                                                                                                               | 20     |
| Subtitle         | 30    | EPUB, PDF, CBZ & manga reader                                                                                                                                      | 29     |
| Promotional text | 170   | Read EPUB, PDF and comics you own, offline, with no account. Or connect your own library server and pick up where you left off on any device. Open source, no ads. | 162    |
| Keywords         | 100   | epub,pdf,cbz,cbr,manga,manhwa,webtoon,comic,ebook,mobi,komga,kavita,opds,library,self hosted,offline                                                               | 100    |

### Description

```text
Chek is a free, open-source reader for books, comics and manga. Open the files you own, or connect a library server you run and read it on every device.

READ YOUR OWN FILES
Open EPUB, PDF, CBZ and CBT comics, MOBI, AZW3, FictionBook, plain text and Markdown from Files, iCloud Drive or the share sheet. Each book opens where you left off. No account, and everything works offline.

BUILT FOR COMICS AND BOOKS ALIKE
Full-screen pages, long-strip scrolling for webtoons, and right-to-left reading for manga. Chapters flow into each other, so the next one is a swipe away. For books, choose the theme, font and size you like.

YOUR OWN LIBRARY SERVER
Chek server is free and open source, and runs at home with one command. Point it at your folders and read them on iPhone and iPad, with your reading position kept in step. Already use Komga or Kavita? Chek server reads those libraries too.

SITES AND NEW CHAPTERS
A library can add sites, so you search and read them in the same app. Follow a series to hear when a new chapter is out, and download chapters to read offline.

LOOK AROUND FIRST
Open the Sample Library to browse public-domain and Creative Commons books and comics. Nothing to set up.

PRIVATE BY DESIGN
No ads, no analytics, no tracking. Your files stay on your device, and you sign in only to libraries you add.

Chek is built in the open at github.com/readchek. Guides for running your own library are at docs.chek.page.
```

### Screenshots, in order

Each caption is the one line of text on the slide. The first two carry the pitch, since most people see only those in search results.

| #   | Screen                                            | Caption                                   |
| --- | ------------------------------------------------- | ----------------------------------------- |
| 1   | Home with Continue Reading and shelves            | Your books and comics. One quiet reader.  |
| 2   | A comic page, full screen                         | Comics that fill the screen.              |
| 3   | A book page with the Appearance panel             | Read your way. Any theme, font and size.  |
| 4   | Library grid of your own files                    | Every format, offline, with no account.   |
| 5   | Shared tab with a library open                    | Your own library server, on every device. |
| 6   | A site's series with chapters and Follow          | Follow a series. New chapters find you.   |
| 7   | Search across library, shared libraries and sites | One search for everything you read.       |

Slides 1 to 7 match the captures `apple/AppStore/README.md` in readchek/app already describes (`1-home` to `7-search`), so no new screens are needed, only new captions.

## Product Hunt

The first launch described Chek as a reader. People did not learn that it is open source, that the server is theirs to run, or what extensions do. This version says those three things in the tagline, the first line and the first image.

| Field   | Limit | Copy                                                       | Length |
| ------- | ----- | ---------------------------------------------------------- | ------ |
| Name    | 40    | Chek                                                       | 4      |
| Tagline | 60    | Open-source reader and library server for books and comics | 58     |

### Description

Product Hunt allows 500 characters. This is 463.

```text
Chek is a free, open-source reader for books, comics and manga. Open your own EPUB, PDF and CBZ files offline with no account. Or self-host Chek server with one Docker command: it turns your folders into a private library, syncs your place across iPhone, iPad, Android (early beta) and web, and grows with WebAssembly extensions that add new sources. It reads Komga and Kavita, speaks OPDS, and has an API and an MCP server for AI assistants. No ads, no tracking.
```

### Gallery, in order

| #   | Image                                                                                 | Line on the image                            |
| --- | ------------------------------------------------------------------------------------- | -------------------------------------------- |
| 1   | Phone, tablet and browser showing the same comic at the same page                     | Open source. Your library, on every device.  |
| 2   | Terminal with the one `docker run` line beside the admin panel's count of books found | Your own server in one command.              |
| 3   | Add or remove sites, with Pepper&Carrot and Project Gutenberg Classics                | Extensions add new places to read from.      |
| 4   | A comic page full screen in a real device frame                                       | Built for comics and manga.                  |
| 5   | A book page with themes                                                               | And for books.                               |
| 6   | Claude answering "what was I reading?" from the library over MCP                      | Ask your library. An MCP server is built in. |
| 7   | The GitHub organization page                                                          | Apps, engine and server: all open source.    |

Use real device frames with equally full screens. The film goes in as its YouTube link.

### Maker's first comment

```text
Hi Product Hunt. I'm Arya, and I made Chek.

I first built it for my wife, and it grew into one reader for books, comics and manga.

What makes Chek different:

• It works with nothing. Open an EPUB, PDF or comic file and read. No account, no server, offline.
• The server is yours. One Docker command, point it at your folders, and every device shows the same library and the same page. It also reads Komga and Kavita libraries.
• Extensions. Small WebAssembly plugins teach the server to read a website. The public catalog starts with Pepper&Carrot and Project Gutenberg classics, and the docs show how to write your own.
• It's open. Apps, reading engine and server are on GitHub, with a documented API, OPDS, and an MCP server so Claude or Codex can search your library.
• No ads, no analytics, no tracking.

Honest notes: the Android app is an early beta and I'd love testers. Claude and Codex wrote most of the code; I direct, review, test and ship it.

Try the demo in your browser at demo.chek.page, with nothing to install. I'd love to hear what's missing.
```

Two sentences in that comment are Arya's to confirm before posting, since they are personal: the origin story, and the line about how the code was written.

Product Hunt's rule on launching the same product again was not checked here. Confirm it before scheduling.

## Android release page

For the GitHub release notes and, later, Google Play.

```text
Chek for Android is in early beta. It reads the same files and the same library servers as Chek on iPhone and iPad, with a Material design of its own.

• Open EPUB, PDF, CBZ and more from your device, offline, with no account.
• Connect a Chek server you run, and pick up where you left off on another device.
• Add sites to a library, follow series and download chapters.

It needs testers. Tell us what breaks or feels wrong at github.com/readchek/chek/issues/new/choose.
```
