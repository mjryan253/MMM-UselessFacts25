# MMM-UselessFacts

Module to display useless and random facts.
Currently supported in english or german

Facts are randomly fetched from two different APIs:
- https://uselessfacts.jsph.pl/
- https://useless.dotenv.dev/

------------

## Installation

Download this into your modules folder

For example:

cd ~/MagicMirror/modules

git clone https://github.com/yourdawi/MMM-UselessFacts

------------

## Config

Add to config

```javascript
{
    module: "MMM-UselessFacts",
    position: "middle_center",
    config: {
        updateInterval: 3600000, // 1 hour (default)
        fadeSpeed: 4000,
        language: "en" // Change to your language - "de" for german (only applies to uselessfacts.jsph.pl API)
    }
}
```

**Note:** The module randomly selects between two APIs each time it fetches a fact. The `language` parameter only applies to the `uselessfacts.jsph.pl` API endpoint.
