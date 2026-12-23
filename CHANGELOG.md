# Release Notes

## [v0.7.0](https://github.com/cybex-gmbh/laravel-transmorpher-client/compare/v0.6.0...v0.7.0)

- Increased chunk upload timeout to 120 seconds

### Features

- Added an error message for timed out uploads
- Added the possibility to configure the timeout for each uploaded chunk via the `TRANSMORPHER_UPLOAD_CHUNK_TIMEOUT_SECONDS` environment variable

### Fixes

- Fixed an issue where error messages received from S3 would lead to a crash
- Fixed an issue where error messages produced by Dropzone, e.g. timeouts, would lead to a crash

## [v0.6.0](https://github.com/cybex-gmbh/laravel-transmorpher-client/compare/v0.5.1...v0.6.0)

> [!WARNING]
> Breaking changes!
>
> For more information, see the [upgrade guide](UPGRADE-GUIDE.md#v051-to-v060).

- The Transmorpher Media Server API v1 is no longer supported
- The default config now uses a chunk size of 5 MiB to support S3-Multi-Part uploads
  - If a lower value is given and the Media Server is using S3-Multi-Part uploads, the chunk size will automatically be set to 5 MiB when uploading
- The `config/transmorpher.php` file was split up into multiple config files in `config/transmorpher/`
  - Some config keys have been renamed 
  - Removed unused `transmorpher.client_name` config key and `getClientName()` method from Media classes
- Route names and paths have changed to be more uniform
- Error messages are now cleared once a new file is dropped into the dropzone

### Features

- Now supports Transmorpher Media Server API v2
  - To use this version of the package, you need a Transmorpher Media Server v0.9.0 or higher
- Now supports Laravel 13
- The config file has been split up and configs can now be published individually
- The prefix for routes provided by this package can now be configured via the `transmorpher.routes.prefix` config key

### Fixes

- Fixed an issue where thumbnails for very wide images were extending beyond the dropzone area
- Fixed an issue where the HTML video player would overflow the dropzone area
- Fixed an issue where version thumbnails would display old images due to browser caching, when a media has been deleted and re-uploaded

### Development

- A new base image has been introduced, for usage see the [README Development section](README.md#development)
- The package's assets are now symlinked to the app directory, manually publishing assets after compiling is no longer needed
- The large transmorpher.js file has been split up into separate files for better maintainability

## [v0.5.1](https://github.com/cybex-gmbh/laravel-transmorpher-client/compare/v0.5.0...v0.5.1)

- Add support for Laravel 12

## [v0.5.0](https://github.com/cybex-gmbh/laravel-transmorpher-client/compare/v0.4.0...v0.5.0)

### Features
- PDF uploads are now supported
  - PDFs can be uploaded and previewed
  - Requesting a PDF without a format will return the document
  - Requesting a PDF with an image format will return the document as an image
  - Available transformations:
    - ppi: The ppi will be multiplied with the document dimensions, which results in the image resolution
    - p: The page to be displayed as image
    - all regular image transformations

- When defining media via methods, the name of the calling method will now automatically be used as media name.
See the according [readme section](README.md#allow-models-to-have-images-and-videos) for more information
  
## [v0.4.0](https://github.com/cybex-gmbh/laravel-transmorpher-client/compare/v0.3.0...v0.4.0)

> [!WARNING]
> Breaking changes! 
> 
> For more information, see the [upgrade guide](UPGRADE-GUIDE.md#v030-to-v040).

### Features

- Route middlewares are now fully configurable
  - the `SubstituteBindings` middleware is now always applied as it is necessary to resolve route model bindings
  - when `transmorpher.routeMiddleware` is not set, the `web` and `auth` middlewares are applied
  - already published config files have to be adjusted accordingly

- Responses which included media URLs now include media type specific URLs
  - for videos, the MP4 URL, HLS URL, DASH URL and thumbnail URL are now included in the response
  - for images, the fullsize URL and thumbnail URL are now included in the response
  - for deleted media, the placeholder URL is included in the response

### Bug Fixes

- fixed a bug where overwriting uploads would fail when the dropzone was not in the initial state (e.g., freshly loaded page)
- fixed a bug where unintentional requests for upload slots where made when dropping a wrong mimetype into the video dropzone
