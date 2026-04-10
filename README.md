# Startpage

A startpage with dynamic theming via Matugen.

![preview](./preview.png)

## Features

- Clock and date display
- Tabbed interface (Work, Dev, Chill)
- Search bar with shortcuts (`y:` YouTube, `r:` Reddit, `gh:` GitHub)
- Keyboard navigation (1, 2, 3 to switch tabs)
- Mouse wheel tab cycling
- Random banner selection
- Dynamic color theming with Matugen


## Matugen Setup

To automate the theming process, add your template and output paths to your Matugen configuration file (usually located at `~/.config/matugen/config.toml`).
1. Update config.toml

Add a [templates] block to define where Matugen should look for your startpage template and where it should save the generated CSS:
```TOML
[templates.startpage]
input_path = '~/.config/startpage/matugen/startpage.css'
output_path = '~/.config/startpage/matugen/matugen-colors.css'
```

2. Generate Colors

Once your config is set, you only need to point Matugen to your desired image. It will automatically apply the template rules defined above:


```sh
matugen image /path/to/your/image.png
```

This will populate `matugen-colors.css` with Material 3 variables based on your image's palette. Simply refresh your startpage to see the changes.


### Keyboard Shortcuts

- `1` - Work tab
- `2` - Dev tab
- `3` - Chill tab
- `Enter` in search - Perform search

Search shortcuts:
- `y: <query>` - YouTube search
- `r: <query>` - Reddit search
- `gh: <query>` - GitHub search
- Default - Google search
