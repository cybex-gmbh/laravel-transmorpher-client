/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/dropzone/dist/dropzone.mjs"
/*!*************************************************!*\
  !*** ./node_modules/dropzone/dist/dropzone.mjs ***!
  \*************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dropzone: () => (/* binding */ $3ed269f2f0fb224b$export$2e2bcd8739ae039),
/* harmony export */   "default": () => (/* binding */ $3ed269f2f0fb224b$export$2e2bcd8739ae039)
/* harmony export */ });
/* harmony import */ var just_extend__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! just-extend */ "./node_modules/just-extend/index.esm.js");


function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}

class $4040acfd8584338d$export$2e2bcd8739ae039 {
    // Add an event listener for given event
    on(event, fn) {
        this._callbacks = this._callbacks || {
        };
        // Create namespace for this event
        if (!this._callbacks[event]) this._callbacks[event] = [];
        this._callbacks[event].push(fn);
        return this;
    }
    emit(event, ...args) {
        this._callbacks = this._callbacks || {
        };
        let callbacks = this._callbacks[event];
        if (callbacks) for (let callback of callbacks)callback.apply(this, args);
        // trigger a corresponding DOM event
        if (this.element) this.element.dispatchEvent(this.makeEvent("dropzone:" + event, {
            args: args
        }));
        return this;
    }
    makeEvent(eventName, detail) {
        let params = {
            bubbles: true,
            cancelable: true,
            detail: detail
        };
        if (typeof window.CustomEvent === "function") return new CustomEvent(eventName, params);
        else {
            // IE 11 support
            // https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent/CustomEvent
            var evt = document.createEvent("CustomEvent");
            evt.initCustomEvent(eventName, params.bubbles, params.cancelable, params.detail);
            return evt;
        }
    }
    // Remove event listener for given event. If fn is not provided, all event
    // listeners for that event will be removed. If neither is provided, all
    // event listeners will be removed.
    off(event, fn) {
        if (!this._callbacks || arguments.length === 0) {
            this._callbacks = {
            };
            return this;
        }
        // specific event
        let callbacks = this._callbacks[event];
        if (!callbacks) return this;
        // remove all handlers
        if (arguments.length === 1) {
            delete this._callbacks[event];
            return this;
        }
        // remove specific handler
        for(let i = 0; i < callbacks.length; i++){
            let callback = callbacks[i];
            if (callback === fn) {
                callbacks.splice(i, 1);
                break;
            }
        }
        return this;
    }
}



var $fd6031f88dce2e32$exports = {};
$fd6031f88dce2e32$exports = "<div class=\"dz-preview dz-file-preview\">\n  <div class=\"dz-image\"><img data-dz-thumbnail=\"\"></div>\n  <div class=\"dz-details\">\n    <div class=\"dz-size\"><span data-dz-size=\"\"></span></div>\n    <div class=\"dz-filename\"><span data-dz-name=\"\"></span></div>\n  </div>\n  <div class=\"dz-progress\">\n    <span class=\"dz-upload\" data-dz-uploadprogress=\"\"></span>\n  </div>\n  <div class=\"dz-error-message\"><span data-dz-errormessage=\"\"></span></div>\n  <div class=\"dz-success-mark\">\n    <svg width=\"54\" height=\"54\" viewBox=\"0 0 54 54\" fill=\"white\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M10.2071 29.7929L14.2929 25.7071C14.6834 25.3166 15.3166 25.3166 15.7071 25.7071L21.2929 31.2929C21.6834 31.6834 22.3166 31.6834 22.7071 31.2929L38.2929 15.7071C38.6834 15.3166 39.3166 15.3166 39.7071 15.7071L43.7929 19.7929C44.1834 20.1834 44.1834 20.8166 43.7929 21.2071L22.7071 42.2929C22.3166 42.6834 21.6834 42.6834 21.2929 42.2929L10.2071 31.2071C9.81658 30.8166 9.81658 30.1834 10.2071 29.7929Z\"></path>\n    </svg>\n  </div>\n  <div class=\"dz-error-mark\">\n    <svg width=\"54\" height=\"54\" viewBox=\"0 0 54 54\" fill=\"white\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M26.2929 20.2929L19.2071 13.2071C18.8166 12.8166 18.1834 12.8166 17.7929 13.2071L13.2071 17.7929C12.8166 18.1834 12.8166 18.8166 13.2071 19.2071L20.2929 26.2929C20.6834 26.6834 20.6834 27.3166 20.2929 27.7071L13.2071 34.7929C12.8166 35.1834 12.8166 35.8166 13.2071 36.2071L17.7929 40.7929C18.1834 41.1834 18.8166 41.1834 19.2071 40.7929L26.2929 33.7071C26.6834 33.3166 27.3166 33.3166 27.7071 33.7071L34.7929 40.7929C35.1834 41.1834 35.8166 41.1834 36.2071 40.7929L40.7929 36.2071C41.1834 35.8166 41.1834 35.1834 40.7929 34.7929L33.7071 27.7071C33.3166 27.3166 33.3166 26.6834 33.7071 26.2929L40.7929 19.2071C41.1834 18.8166 41.1834 18.1834 40.7929 17.7929L36.2071 13.2071C35.8166 12.8166 35.1834 12.8166 34.7929 13.2071L27.7071 20.2929C27.3166 20.6834 26.6834 20.6834 26.2929 20.2929Z\"></path>\n    </svg>\n  </div>\n</div>\n";


let $4ca367182776f80b$var$defaultOptions = {
    /**
   * Has to be specified on elements other than form (or when the form doesn't
   * have an `action` attribute).
   *
   * You can also provide a function that will be called with `files` and
   * `dataBlocks`  and must return the url as string.
   */ url: null,
    /**
   * Can be changed to `"put"` if necessary. You can also provide a function
   * that will be called with `files` and must return the method (since `v3.12.0`).
   */ method: "post",
    /**
   * Will be set on the XHRequest.
   */ withCredentials: false,
    /**
   * The timeout for the XHR requests in milliseconds (since `v4.4.0`).
   * If set to null or 0, no timeout is going to be set.
   */ timeout: null,
    /**
   * How many file uploads to process in parallel (See the
   * Enqueuing file uploads documentation section for more info)
   */ parallelUploads: 2,
    /**
   * Whether to send multiple files in one request. If
   * this it set to true, then the fallback file input element will
   * have the `multiple` attribute as well. This option will
   * also trigger additional events (like `processingmultiple`). See the events
   * documentation section for more information.
   */ uploadMultiple: false,
    /**
   * Whether you want files to be uploaded in chunks to your server. This can't be
   * used in combination with `uploadMultiple`.
   *
   * See [chunksUploaded](#config-chunksUploaded) for the callback to finalise an upload.
   */ chunking: false,
    /**
   * If `chunking` is enabled, this defines whether **every** file should be chunked,
   * even if the file size is below chunkSize. This means, that the additional chunk
   * form data will be submitted and the `chunksUploaded` callback will be invoked.
   */ forceChunking: false,
    /**
   * If `chunking` is `true`, then this defines the chunk size in bytes.
   */ chunkSize: 2097152,
    /**
   * If `true`, the individual chunks of a file are being uploaded simultaneously.
   */ parallelChunkUploads: false,
    /**
   * Whether a chunk should be retried if it fails.
   */ retryChunks: false,
    /**
   * If `retryChunks` is true, how many times should it be retried.
   */ retryChunksLimit: 3,
    /**
   * The maximum filesize (in MiB) that is allowed to be uploaded.
   */ maxFilesize: 256,
    /**
   * The name of the file param that gets transferred.
   * **NOTE**: If you have the option  `uploadMultiple` set to `true`, then
   * Dropzone will append `[]` to the name.
   */ paramName: "file",
    /**
   * Whether thumbnails for images should be generated
   */ createImageThumbnails: true,
    /**
   * In MB. When the filename exceeds this limit, the thumbnail will not be generated.
   */ maxThumbnailFilesize: 10,
    /**
   * If `null`, the ratio of the image will be used to calculate it.
   */ thumbnailWidth: 120,
    /**
   * The same as `thumbnailWidth`. If both are null, images will not be resized.
   */ thumbnailHeight: 120,
    /**
   * How the images should be scaled down in case both, `thumbnailWidth` and `thumbnailHeight` are provided.
   * Can be either `contain` or `crop`.
   */ thumbnailMethod: "crop",
    /**
   * If set, images will be resized to these dimensions before being **uploaded**.
   * If only one, `resizeWidth` **or** `resizeHeight` is provided, the original aspect
   * ratio of the file will be preserved.
   *
   * The `options.transformFile` function uses these options, so if the `transformFile` function
   * is overridden, these options don't do anything.
   */ resizeWidth: null,
    /**
   * See `resizeWidth`.
   */ resizeHeight: null,
    /**
   * The mime type of the resized image (before it gets uploaded to the server).
   * If `null` the original mime type will be used. To force jpeg, for example, use `image/jpeg`.
   * See `resizeWidth` for more information.
   */ resizeMimeType: null,
    /**
   * The quality of the resized images. See `resizeWidth`.
   */ resizeQuality: 0.8,
    /**
   * How the images should be scaled down in case both, `resizeWidth` and `resizeHeight` are provided.
   * Can be either `contain` or `crop`.
   */ resizeMethod: "contain",
    /**
   * The base that is used to calculate the **displayed** filesize. You can
   * change this to 1024 if you would rather display kibibytes, mebibytes,
   * etc... 1024 is technically incorrect, because `1024 bytes` are `1 kibibyte`
   * not `1 kilobyte`. You can change this to `1024` if you don't care about
   * validity.
   */ filesizeBase: 1000,
    /**
   * If not `null` defines how many files this Dropzone handles. If it exceeds,
   * the event `maxfilesexceeded` will be called. The dropzone element gets the
   * class `dz-max-files-reached` accordingly so you can provide visual
   * feedback.
   */ maxFiles: null,
    /**
   * An optional object to send additional headers to the server. Eg:
   * `{ "My-Awesome-Header": "header value" }`
   */ headers: null,
    /**
   * Should the default headers be set or not?
   * Accept: application/json <- for requesting json response
   * Cache-Control: no-cache <- Request shouldnt be cached
   * X-Requested-With: XMLHttpRequest <- We sent the request via XMLHttpRequest
   */ defaultHeaders: true,
    /**
   * If `true`, the dropzone element itself will be clickable, if `false`
   * nothing will be clickable.
   *
   * You can also pass an HTML element, a CSS selector (for multiple elements)
   * or an array of those. In that case, all of those elements will trigger an
   * upload when clicked.
   */ clickable: true,
    /**
   * Whether hidden files in directories should be ignored.
   */ ignoreHiddenFiles: true,
    /**
   * The default implementation of `accept` checks the file's mime type or
   * extension against this list. This is a comma separated list of mime
   * types or file extensions.
   *
   * Eg.: `image/*,application/pdf,.psd`
   *
   * If the Dropzone is `clickable` this option will also be used as
   * [`accept`](https://developer.mozilla.org/en-US/docs/HTML/Element/input#attr-accept)
   * parameter on the hidden file input as well.
   */ acceptedFiles: null,
    /**
   * **Deprecated!**
   * Use acceptedFiles instead.
   */ acceptedMimeTypes: null,
    /**
   * If false, files will be added to the queue but the queue will not be
   * processed automatically.
   * This can be useful if you need some additional user input before sending
   * files (or if you want want all files sent at once).
   * If you're ready to send the file simply call `myDropzone.processQueue()`.
   *
   * See the [enqueuing file uploads](#enqueuing-file-uploads) documentation
   * section for more information.
   */ autoProcessQueue: true,
    /**
   * If false, files added to the dropzone will not be queued by default.
   * You'll have to call `enqueueFile(file)` manually.
   */ autoQueue: true,
    /**
   * If `true`, this will add a link to every file preview to remove or cancel (if
   * already uploading) the file. The `dictCancelUpload`, `dictCancelUploadConfirmation`
   * and `dictRemoveFile` options are used for the wording.
   */ addRemoveLinks: false,
    /**
   * Defines where to display the file previews – if `null` the
   * Dropzone element itself is used. Can be a plain `HTMLElement` or a CSS
   * selector. The element should have the `dropzone-previews` class so
   * the previews are displayed properly.
   */ previewsContainer: null,
    /**
   * Set this to `true` if you don't want previews to be shown.
   */ disablePreviews: false,
    /**
   * This is the element the hidden input field (which is used when clicking on the
   * dropzone to trigger file selection) will be appended to. This might
   * be important in case you use frameworks to switch the content of your page.
   *
   * Can be a selector string, or an element directly.
   */ hiddenInputContainer: "body",
    /**
   * If null, no capture type will be specified
   * If camera, mobile devices will skip the file selection and choose camera
   * If microphone, mobile devices will skip the file selection and choose the microphone
   * If camcorder, mobile devices will skip the file selection and choose the camera in video mode
   * On apple devices multiple must be set to false.  AcceptedFiles may need to
   * be set to an appropriate mime type (e.g. "image/*", "audio/*", or "video/*").
   */ capture: null,
    /**
   * **Deprecated**. Use `renameFile` instead.
   */ renameFilename: null,
    /**
   * A function that is invoked before the file is uploaded to the server and renames the file.
   * This function gets the `File` as argument and can use the `file.name`. The actual name of the
   * file that gets used during the upload can be accessed through `file.upload.filename`.
   */ renameFile: null,
    /**
   * If `true` the fallback will be forced. This is very useful to test your server
   * implementations first and make sure that everything works as
   * expected without dropzone if you experience problems, and to test
   * how your fallbacks will look.
   */ forceFallback: false,
    /**
   * The text used before any files are dropped.
   */ dictDefaultMessage: "Drop files here to upload",
    /**
   * The text that replaces the default message text it the browser is not supported.
   */ dictFallbackMessage: "Your browser does not support drag'n'drop file uploads.",
    /**
   * The text that will be added before the fallback form.
   * If you provide a  fallback element yourself, or if this option is `null` this will
   * be ignored.
   */ dictFallbackText: "Please use the fallback form below to upload your files like in the olden days.",
    /**
   * If the filesize is too big.
   * `{{filesize}}` and `{{maxFilesize}}` will be replaced with the respective configuration values.
   */ dictFileTooBig: "File is too big ({{filesize}}MiB). Max filesize: {{maxFilesize}}MiB.",
    /**
   * If the file doesn't match the file type.
   */ dictInvalidFileType: "You can't upload files of this type.",
    /**
   * If the server response was invalid.
   * `{{statusCode}}` will be replaced with the servers status code.
   */ dictResponseError: "Server responded with {{statusCode}} code.",
    /**
   * If `addRemoveLinks` is true, the text to be used for the cancel upload link.
   */ dictCancelUpload: "Cancel upload",
    /**
   * The text that is displayed if an upload was manually canceled
   */ dictUploadCanceled: "Upload canceled.",
    /**
   * If `addRemoveLinks` is true, the text to be used for confirmation when cancelling upload.
   */ dictCancelUploadConfirmation: "Are you sure you want to cancel this upload?",
    /**
   * If `addRemoveLinks` is true, the text to be used to remove a file.
   */ dictRemoveFile: "Remove file",
    /**
   * If this is not null, then the user will be prompted before removing a file.
   */ dictRemoveFileConfirmation: null,
    /**
   * Displayed if `maxFiles` is st and exceeded.
   * The string `{{maxFiles}}` will be replaced by the configuration value.
   */ dictMaxFilesExceeded: "You can not upload any more files.",
    /**
   * Allows you to translate the different units. Starting with `tb` for terabytes and going down to
   * `b` for bytes.
   */ dictFileSizeUnits: {
        tb: "TB",
        gb: "GB",
        mb: "MB",
        kb: "KB",
        b: "b"
    },
    /**
   * Called when dropzone initialized
   * You can add event listeners here
   */ init () {
    },
    /**
   * Can be an **object** of additional parameters to transfer to the server, **or** a `Function`
   * that gets invoked with the `files`, `xhr` and, if it's a chunked upload, `chunk` arguments. In case
   * of a function, this needs to return a map.
   *
   * The default implementation does nothing for normal uploads, but adds relevant information for
   * chunked uploads.
   *
   * This is the same as adding hidden input fields in the form element.
   */ params (files, xhr, chunk) {
        if (chunk) return {
            dzuuid: chunk.file.upload.uuid,
            dzchunkindex: chunk.index,
            dztotalfilesize: chunk.file.size,
            dzchunksize: this.options.chunkSize,
            dztotalchunkcount: chunk.file.upload.totalChunkCount,
            dzchunkbyteoffset: chunk.index * this.options.chunkSize
        };
    },
    /**
   * A function that gets a [file](https://developer.mozilla.org/en-US/docs/DOM/File)
   * and a `done` function as parameters.
   *
   * If the done function is invoked without arguments, the file is "accepted" and will
   * be processed. If you pass an error message, the file is rejected, and the error
   * message will be displayed.
   * This function will not be called if the file is too big or doesn't match the mime types.
   */ accept (file, done) {
        return done();
    },
    /**
   * The callback that will be invoked when all chunks have been uploaded for a file.
   * It gets the file for which the chunks have been uploaded as the first parameter,
   * and the `done` function as second. `done()` needs to be invoked when everything
   * needed to finish the upload process is done.
   */ chunksUploaded: function(file, done) {
        done();
    },
    /**
   * Sends the file as binary blob in body instead of form data.
   * If this is set, the `params` option will be ignored.
   * It's an error to set this to `true` along with `uploadMultiple` since
   * multiple files cannot be in a single binary body.
   */ binaryBody: false,
    /**
   * Gets called when the browser is not supported.
   * The default implementation shows the fallback input field and adds
   * a text.
   */ fallback () {
        // This code should pass in IE7... :(
        let messageElement;
        this.element.className = `${this.element.className} dz-browser-not-supported`;
        for (let child of this.element.getElementsByTagName("div"))if (/(^| )dz-message($| )/.test(child.className)) {
            messageElement = child;
            child.className = "dz-message"; // Removes the 'dz-default' class
            break;
        }
        if (!messageElement) {
            messageElement = $3ed269f2f0fb224b$export$2e2bcd8739ae039.createElement('<div class="dz-message"><span></span></div>');
            this.element.appendChild(messageElement);
        }
        let span = messageElement.getElementsByTagName("span")[0];
        if (span) {
            if (span.textContent != null) span.textContent = this.options.dictFallbackMessage;
            else if (span.innerText != null) span.innerText = this.options.dictFallbackMessage;
        }
        return this.element.appendChild(this.getFallbackForm());
    },
    /**
   * Gets called to calculate the thumbnail dimensions.
   *
   * It gets `file`, `width` and `height` (both may be `null`) as parameters and must return an object containing:
   *
   *  - `srcWidth` & `srcHeight` (required)
   *  - `trgWidth` & `trgHeight` (required)
   *  - `srcX` & `srcY` (optional, default `0`)
   *  - `trgX` & `trgY` (optional, default `0`)
   *
   * Those values are going to be used by `ctx.drawImage()`.
   */ resize (file, width, height, resizeMethod) {
        let info = {
            srcX: 0,
            srcY: 0,
            srcWidth: file.width,
            srcHeight: file.height
        };
        let srcRatio = file.width / file.height;
        // Automatically calculate dimensions if not specified
        if (width == null && height == null) {
            width = info.srcWidth;
            height = info.srcHeight;
        } else if (width == null) width = height * srcRatio;
        else if (height == null) height = width / srcRatio;
        // Make sure images aren't upscaled
        width = Math.min(width, info.srcWidth);
        height = Math.min(height, info.srcHeight);
        let trgRatio = width / height;
        if (info.srcWidth > width || info.srcHeight > height) {
            // Image is bigger and needs rescaling
            if (resizeMethod === "crop") {
                if (srcRatio > trgRatio) {
                    info.srcHeight = file.height;
                    info.srcWidth = info.srcHeight * trgRatio;
                } else {
                    info.srcWidth = file.width;
                    info.srcHeight = info.srcWidth / trgRatio;
                }
            } else if (resizeMethod === "contain") {
                // Method 'contain'
                if (srcRatio > trgRatio) height = width / srcRatio;
                else width = height * srcRatio;
            } else throw new Error(`Unknown resizeMethod '${resizeMethod}'`);
        }
        info.srcX = (file.width - info.srcWidth) / 2;
        info.srcY = (file.height - info.srcHeight) / 2;
        info.trgWidth = width;
        info.trgHeight = height;
        return info;
    },
    /**
   * Can be used to transform the file (for example, resize an image if necessary).
   *
   * The default implementation uses `resizeWidth` and `resizeHeight` (if provided) and resizes
   * images according to those dimensions.
   *
   * Gets the `file` as the first parameter, and a `done()` function as the second, that needs
   * to be invoked with the file when the transformation is done.
   */ transformFile (file, done) {
        if ((this.options.resizeWidth || this.options.resizeHeight) && file.type.match(/image.*/)) return this.resizeImage(file, this.options.resizeWidth, this.options.resizeHeight, this.options.resizeMethod, done);
        else return done(file);
    },
    /**
   * A string that contains the template used for each dropped
   * file. Change it to fulfill your needs but make sure to properly
   * provide all elements.
   *
   * If you want to use an actual HTML element instead of providing a String
   * as a config option, you could create a div with the id `tpl`,
   * put the template inside it and provide the element like this:
   *
   *     document
   *       .querySelector('#tpl')
   *       .innerHTML
   *
   */ previewTemplate: (/*@__PURE__*/$parcel$interopDefault($fd6031f88dce2e32$exports)),
    /*
   Those functions register themselves to the events on init and handle all
   the user interface specific stuff. Overwriting them won't break the upload
   but can break the way it's displayed.
   You can overwrite them if you don't like the default behavior. If you just
   want to add an additional event handler, register it on the dropzone object
   and don't overwrite those options.
   */ // Those are self explanatory and simply concern the DragnDrop.
    drop (e) {
        return this.element.classList.remove("dz-drag-hover");
    },
    dragstart (e) {
    },
    dragend (e) {
        return this.element.classList.remove("dz-drag-hover");
    },
    dragenter (e) {
        return this.element.classList.add("dz-drag-hover");
    },
    dragover (e) {
        return this.element.classList.add("dz-drag-hover");
    },
    dragleave (e) {
        return this.element.classList.remove("dz-drag-hover");
    },
    paste (e) {
    },
    // Called whenever there are no files left in the dropzone anymore, and the
    // dropzone should be displayed as if in the initial state.
    reset () {
        return this.element.classList.remove("dz-started");
    },
    // Called when a file is added to the queue
    // Receives `file`
    addedfile (file) {
        if (this.element === this.previewsContainer) this.element.classList.add("dz-started");
        if (this.previewsContainer && !this.options.disablePreviews) {
            file.previewElement = $3ed269f2f0fb224b$export$2e2bcd8739ae039.createElement(this.options.previewTemplate.trim());
            file.previewTemplate = file.previewElement; // Backwards compatibility
            this.previewsContainer.appendChild(file.previewElement);
            for (var node of file.previewElement.querySelectorAll("[data-dz-name]"))node.textContent = file.name;
            for (node of file.previewElement.querySelectorAll("[data-dz-size]"))node.innerHTML = this.filesize(file.size);
            if (this.options.addRemoveLinks) {
                file._removeLink = $3ed269f2f0fb224b$export$2e2bcd8739ae039.createElement(`<a class="dz-remove" href="javascript:undefined;" data-dz-remove>${this.options.dictRemoveFile}</a>`);
                file.previewElement.appendChild(file._removeLink);
            }
            let removeFileEvent = (e)=>{
                e.preventDefault();
                e.stopPropagation();
                if (file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING) return $3ed269f2f0fb224b$export$2e2bcd8739ae039.confirm(this.options.dictCancelUploadConfirmation, ()=>this.removeFile(file)
                );
                else {
                    if (this.options.dictRemoveFileConfirmation) return $3ed269f2f0fb224b$export$2e2bcd8739ae039.confirm(this.options.dictRemoveFileConfirmation, ()=>this.removeFile(file)
                    );
                    else return this.removeFile(file);
                }
            };
            for (let removeLink of file.previewElement.querySelectorAll("[data-dz-remove]"))removeLink.addEventListener("click", removeFileEvent);
        }
    },
    // Called whenever a file is removed.
    removedfile (file) {
        if (file.previewElement != null && file.previewElement.parentNode != null) file.previewElement.parentNode.removeChild(file.previewElement);
        return this._updateMaxFilesReachedClass();
    },
    // Called when a thumbnail has been generated
    // Receives `file` and `dataUrl`
    thumbnail (file, dataUrl) {
        if (file.previewElement) {
            file.previewElement.classList.remove("dz-file-preview");
            for (let thumbnailElement of file.previewElement.querySelectorAll("[data-dz-thumbnail]")){
                thumbnailElement.alt = file.name;
                thumbnailElement.src = dataUrl;
            }
            return setTimeout(()=>file.previewElement.classList.add("dz-image-preview")
            , 1);
        }
    },
    // Called whenever an error occurs
    // Receives `file` and `message`
    error (file, message) {
        if (file.previewElement) {
            file.previewElement.classList.add("dz-error");
            if (typeof message !== "string" && message.error) message = message.error;
            for (let node of file.previewElement.querySelectorAll("[data-dz-errormessage]"))node.textContent = message;
        }
    },
    errormultiple () {
    },
    // Called when a file gets processed. Since there is a cue, not all added
    // files are processed immediately.
    // Receives `file`
    processing (file) {
        if (file.previewElement) {
            file.previewElement.classList.add("dz-processing");
            if (file._removeLink) return file._removeLink.innerHTML = this.options.dictCancelUpload;
        }
    },
    processingmultiple () {
    },
    // Called whenever the upload progress gets updated.
    // Receives `file`, `progress` (percentage 0-100) and `bytesSent`.
    // To get the total number of bytes of the file, use `file.size`
    uploadprogress (file, progress, bytesSent) {
        if (file.previewElement) for (let node of file.previewElement.querySelectorAll("[data-dz-uploadprogress]"))node.nodeName === "PROGRESS" ? node.value = progress : node.style.width = `${progress}%`;
    },
    // Called whenever the total upload progress gets updated.
    // Called with totalUploadProgress (0-100), totalBytes and totalBytesSent
    totaluploadprogress () {
    },
    // Called just before the file is sent. Gets the `xhr` object as second
    // parameter, so you can modify it (for example to add a CSRF token) and a
    // `formData` object to add additional information.
    sending () {
    },
    sendingmultiple () {
    },
    // When the complete upload is finished and successful
    // Receives `file`
    success (file) {
        if (file.previewElement) return file.previewElement.classList.add("dz-success");
    },
    successmultiple () {
    },
    // When the upload is canceled.
    canceled (file) {
        return this.emit("error", file, this.options.dictUploadCanceled);
    },
    canceledmultiple () {
    },
    // When the upload is finished, either with success or an error.
    // Receives `file`
    complete (file) {
        if (file._removeLink) file._removeLink.innerHTML = this.options.dictRemoveFile;
        if (file.previewElement) return file.previewElement.classList.add("dz-complete");
    },
    completemultiple () {
    },
    maxfilesexceeded () {
    },
    maxfilesreached () {
    },
    queuecomplete () {
    },
    addedfiles () {
    }
};
var $4ca367182776f80b$export$2e2bcd8739ae039 = $4ca367182776f80b$var$defaultOptions;


class $3ed269f2f0fb224b$export$2e2bcd8739ae039 extends $4040acfd8584338d$export$2e2bcd8739ae039 {
    static initClass() {
        // Exposing the emitter class, mainly for tests
        this.prototype.Emitter = $4040acfd8584338d$export$2e2bcd8739ae039;
        /*
     This is a list of all available events you can register on a dropzone object.

     You can register an event handler like this:

     dropzone.on("dragEnter", function() { });

     */ this.prototype.events = [
            "drop",
            "dragstart",
            "dragend",
            "dragenter",
            "dragover",
            "dragleave",
            "addedfile",
            "addedfiles",
            "removedfile",
            "thumbnail",
            "error",
            "errormultiple",
            "processing",
            "processingmultiple",
            "uploadprogress",
            "totaluploadprogress",
            "sending",
            "sendingmultiple",
            "success",
            "successmultiple",
            "canceled",
            "canceledmultiple",
            "complete",
            "completemultiple",
            "reset",
            "maxfilesexceeded",
            "maxfilesreached",
            "queuecomplete", 
        ];
        this.prototype._thumbnailQueue = [];
        this.prototype._processingThumbnail = false;
    }
    // Returns all files that have been accepted
    getAcceptedFiles() {
        return this.files.filter((file)=>file.accepted
        ).map((file)=>file
        );
    }
    // Returns all files that have been rejected
    // Not sure when that's going to be useful, but added for completeness.
    getRejectedFiles() {
        return this.files.filter((file)=>!file.accepted
        ).map((file)=>file
        );
    }
    getFilesWithStatus(status) {
        return this.files.filter((file)=>file.status === status
        ).map((file)=>file
        );
    }
    // Returns all files that are in the queue
    getQueuedFiles() {
        return this.getFilesWithStatus($3ed269f2f0fb224b$export$2e2bcd8739ae039.QUEUED);
    }
    getUploadingFiles() {
        return this.getFilesWithStatus($3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING);
    }
    getAddedFiles() {
        return this.getFilesWithStatus($3ed269f2f0fb224b$export$2e2bcd8739ae039.ADDED);
    }
    // Files that are either queued or uploading
    getActiveFiles() {
        return this.files.filter((file)=>file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING || file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.QUEUED
        ).map((file)=>file
        );
    }
    // The function that gets called when Dropzone is initialized. You
    // can (and should) setup event listeners inside this function.
    init() {
        // In case it isn't set already
        if (this.element.tagName === "form") this.element.setAttribute("enctype", "multipart/form-data");
        if (this.element.classList.contains("dropzone") && !this.element.querySelector(".dz-message")) this.element.appendChild($3ed269f2f0fb224b$export$2e2bcd8739ae039.createElement(`<div class="dz-default dz-message"><button class="dz-button" type="button">${this.options.dictDefaultMessage}</button></div>`));
        if (this.clickableElements.length) {
            let setupHiddenFileInput = ()=>{
                if (this.hiddenFileInput) this.hiddenFileInput.parentNode.removeChild(this.hiddenFileInput);
                this.hiddenFileInput = document.createElement("input");
                this.hiddenFileInput.setAttribute("type", "file");
                if (this.options.maxFiles === null || this.options.maxFiles > 1) this.hiddenFileInput.setAttribute("multiple", "multiple");
                this.hiddenFileInput.className = "dz-hidden-input";
                if (this.options.acceptedFiles !== null) this.hiddenFileInput.setAttribute("accept", this.options.acceptedFiles);
                if (this.options.capture !== null) this.hiddenFileInput.setAttribute("capture", this.options.capture);
                // Making sure that no one can "tab" into this field.
                this.hiddenFileInput.setAttribute("tabindex", "-1");
                // Not setting `display="none"` because some browsers don't accept clicks
                // on elements that aren't displayed.
                this.hiddenFileInput.style.visibility = "hidden";
                this.hiddenFileInput.style.position = "absolute";
                this.hiddenFileInput.style.top = "0";
                this.hiddenFileInput.style.left = "0";
                this.hiddenFileInput.style.height = "0";
                this.hiddenFileInput.style.width = "0";
                $3ed269f2f0fb224b$export$2e2bcd8739ae039.getElement(this.options.hiddenInputContainer, "hiddenInputContainer").appendChild(this.hiddenFileInput);
                this.hiddenFileInput.addEventListener("change", ()=>{
                    let { files: files  } = this.hiddenFileInput;
                    if (files.length) for (let file of files)this.addFile(file);
                    this.emit("addedfiles", files);
                    setupHiddenFileInput();
                });
            };
            setupHiddenFileInput();
        }
        this.URL = window.URL !== null ? window.URL : window.webkitURL;
        // Setup all event listeners on the Dropzone object itself.
        // They're not in @setupEventListeners() because they shouldn't be removed
        // again when the dropzone gets disabled.
        for (let eventName of this.events)this.on(eventName, this.options[eventName]);
        this.on("uploadprogress", ()=>this.updateTotalUploadProgress()
        );
        this.on("removedfile", ()=>this.updateTotalUploadProgress()
        );
        this.on("canceled", (file)=>this.emit("complete", file)
        );
        // Emit a `queuecomplete` event if all files finished uploading.
        this.on("complete", (file)=>{
            if (this.getAddedFiles().length === 0 && this.getUploadingFiles().length === 0 && this.getQueuedFiles().length === 0) // This needs to be deferred so that `queuecomplete` really triggers after `complete`
            return setTimeout(()=>this.emit("queuecomplete")
            , 0);
        });
        const containsFiles = function(e) {
            if (e.dataTransfer.types) // Because e.dataTransfer.types is an Object in
            // IE, we need to iterate like this instead of
            // using e.dataTransfer.types.some()
            for(var i = 0; i < e.dataTransfer.types.length; i++){
                if (e.dataTransfer.types[i] === "Files") return true;
            }
            return false;
        };
        let noPropagation = function(e) {
            // If there are no files, we don't want to stop
            // propagation so we don't interfere with other
            // drag and drop behaviour.
            if (!containsFiles(e)) return;
            e.stopPropagation();
            if (e.preventDefault) return e.preventDefault();
            else return e.returnValue = false;
        };
        // Create the listeners
        this.listeners = [
            {
                element: this.element,
                events: {
                    dragstart: (e)=>{
                        return this.emit("dragstart", e);
                    },
                    dragenter: (e)=>{
                        noPropagation(e);
                        return this.emit("dragenter", e);
                    },
                    dragover: (e)=>{
                        // Makes it possible to drag files from chrome's download bar
                        // http://stackoverflow.com/questions/19526430/drag-and-drop-file-uploads-from-chrome-downloads-bar
                        // Try is required to prevent bug in Internet Explorer 11 (SCRIPT65535 exception)
                        let efct;
                        try {
                            efct = e.dataTransfer.effectAllowed;
                        } catch (error) {
                        }
                        e.dataTransfer.dropEffect = "move" === efct || "linkMove" === efct ? "move" : "copy";
                        noPropagation(e);
                        return this.emit("dragover", e);
                    },
                    dragleave: (e)=>{
                        return this.emit("dragleave", e);
                    },
                    drop: (e)=>{
                        noPropagation(e);
                        return this.drop(e);
                    },
                    dragend: (e)=>{
                        return this.emit("dragend", e);
                    }
                }
            }, 
        ];
        this.clickableElements.forEach((clickableElement)=>{
            return this.listeners.push({
                element: clickableElement,
                events: {
                    click: (evt)=>{
                        // Only the actual dropzone or the message element should trigger file selection
                        if (clickableElement !== this.element || evt.target === this.element || $3ed269f2f0fb224b$export$2e2bcd8739ae039.elementInside(evt.target, this.element.querySelector(".dz-message"))) this.hiddenFileInput.click(); // Forward the click
                        return true;
                    }
                }
            });
        });
        this.enable();
        return this.options.init.call(this);
    }
    // Not fully tested yet
    destroy() {
        this.disable();
        this.removeAllFiles(true);
        if (this.hiddenFileInput != null ? this.hiddenFileInput.parentNode : undefined) {
            this.hiddenFileInput.parentNode.removeChild(this.hiddenFileInput);
            this.hiddenFileInput = null;
        }
        delete this.element.dropzone;
        return $3ed269f2f0fb224b$export$2e2bcd8739ae039.instances.splice($3ed269f2f0fb224b$export$2e2bcd8739ae039.instances.indexOf(this), 1);
    }
    updateTotalUploadProgress() {
        let totalUploadProgress;
        let totalBytesSent = 0;
        let totalBytes = 0;
        let activeFiles = this.getActiveFiles();
        if (activeFiles.length) {
            for (let file of this.getActiveFiles()){
                totalBytesSent += file.upload.bytesSent;
                totalBytes += file.upload.total;
            }
            totalUploadProgress = 100 * totalBytesSent / totalBytes;
        } else totalUploadProgress = 100;
        return this.emit("totaluploadprogress", totalUploadProgress, totalBytes, totalBytesSent);
    }
    // @options.paramName can be a function taking one parameter rather than a string.
    // A parameter name for a file is obtained simply by calling this with an index number.
    _getParamName(n) {
        if (typeof this.options.paramName === "function") return this.options.paramName(n);
        else return `${this.options.paramName}${this.options.uploadMultiple ? `[${n}]` : ""}`;
    }
    // If @options.renameFile is a function,
    // the function will be used to rename the file.name before appending it to the formData
    _renameFile(file) {
        if (typeof this.options.renameFile !== "function") return file.name;
        return this.options.renameFile(file);
    }
    // Returns a form that can be used as fallback if the browser does not support DragnDrop
    //
    // If the dropzone is already a form, only the input field and button are returned. Otherwise a complete form element is provided.
    // This code has to pass in IE7 :(
    getFallbackForm() {
        let existingFallback, form;
        if (existingFallback = this.getExistingFallback()) return existingFallback;
        let fieldsString = '<div class="dz-fallback">';
        if (this.options.dictFallbackText) fieldsString += `<p>${this.options.dictFallbackText}</p>`;
        fieldsString += `<input type="file" name="${this._getParamName(0)}" ${this.options.uploadMultiple ? 'multiple="multiple"' : undefined} /><input type="submit" value="Upload!"></div>`;
        let fields = $3ed269f2f0fb224b$export$2e2bcd8739ae039.createElement(fieldsString);
        if (this.element.tagName !== "FORM") {
            form = $3ed269f2f0fb224b$export$2e2bcd8739ae039.createElement(`<form action="${this.options.url}" enctype="multipart/form-data" method="${this.options.method}"></form>`);
            form.appendChild(fields);
        } else {
            // Make sure that the enctype and method attributes are set properly
            this.element.setAttribute("enctype", "multipart/form-data");
            this.element.setAttribute("method", this.options.method);
        }
        return form != null ? form : fields;
    }
    // Returns the fallback elements if they exist already
    //
    // This code has to pass in IE7 :(
    getExistingFallback() {
        let getFallback = function(elements) {
            for (let el of elements){
                if (/(^| )fallback($| )/.test(el.className)) return el;
            }
        };
        for (let tagName of [
            "div",
            "form"
        ]){
            var fallback;
            if (fallback = getFallback(this.element.getElementsByTagName(tagName))) return fallback;
        }
    }
    // Activates all listeners stored in @listeners
    setupEventListeners() {
        return this.listeners.map((elementListeners)=>(()=>{
                let result = [];
                for(let event in elementListeners.events){
                    let listener = elementListeners.events[event];
                    result.push(elementListeners.element.addEventListener(event, listener, false));
                }
                return result;
            })()
        );
    }
    // Deactivates all listeners stored in @listeners
    removeEventListeners() {
        return this.listeners.map((elementListeners)=>(()=>{
                let result = [];
                for(let event in elementListeners.events){
                    let listener = elementListeners.events[event];
                    result.push(elementListeners.element.removeEventListener(event, listener, false));
                }
                return result;
            })()
        );
    }
    // Removes all event listeners and cancels all files in the queue or being processed.
    disable() {
        this.clickableElements.forEach((element)=>element.classList.remove("dz-clickable")
        );
        this.removeEventListeners();
        this.disabled = true;
        return this.files.map((file)=>this.cancelUpload(file)
        );
    }
    enable() {
        delete this.disabled;
        this.clickableElements.forEach((element)=>element.classList.add("dz-clickable")
        );
        return this.setupEventListeners();
    }
    // Returns a nicely formatted filesize
    filesize(size) {
        let selectedSize = 0;
        let selectedUnit = "b";
        if (size > 0) {
            let units = [
                "tb",
                "gb",
                "mb",
                "kb",
                "b"
            ];
            for(let i = 0; i < units.length; i++){
                let unit = units[i];
                let cutoff = Math.pow(this.options.filesizeBase, 4 - i) / 10;
                if (size >= cutoff) {
                    selectedSize = size / Math.pow(this.options.filesizeBase, 4 - i);
                    selectedUnit = unit;
                    break;
                }
            }
            selectedSize = Math.round(10 * selectedSize) / 10; // Cutting of digits
        }
        return `<strong>${selectedSize}</strong> ${this.options.dictFileSizeUnits[selectedUnit]}`;
    }
    // Adds or removes the `dz-max-files-reached` class from the form.
    _updateMaxFilesReachedClass() {
        if (this.options.maxFiles != null && this.getAcceptedFiles().length >= this.options.maxFiles) {
            if (this.getAcceptedFiles().length === this.options.maxFiles) this.emit("maxfilesreached", this.files);
            return this.element.classList.add("dz-max-files-reached");
        } else return this.element.classList.remove("dz-max-files-reached");
    }
    drop(e) {
        if (!e.dataTransfer) return;
        this.emit("drop", e);
        // Convert the FileList to an Array
        // This is necessary for IE11
        let files = [];
        for(let i = 0; i < e.dataTransfer.files.length; i++)files[i] = e.dataTransfer.files[i];
        // Even if it's a folder, files.length will contain the folders.
        if (files.length) {
            let { items: items  } = e.dataTransfer;
            if (items && items.length && items[0].webkitGetAsEntry != null) // The browser supports dropping of folders, so handle items instead of files
            this._addFilesFromItems(items);
            else this.handleFiles(files);
        }
        this.emit("addedfiles", files);
    }
    paste(e) {
        if ($3ed269f2f0fb224b$var$__guard__(e != null ? e.clipboardData : undefined, (x)=>x.items
        ) == null) return;
        this.emit("paste", e);
        let { items: items  } = e.clipboardData;
        if (items.length) return this._addFilesFromItems(items);
    }
    handleFiles(files) {
        for (let file of files)this.addFile(file);
    }
    // When a folder is dropped (or files are pasted), items must be handled
    // instead of files.
    _addFilesFromItems(items) {
        return (()=>{
            let result = [];
            for (let item of items){
                var entry;
                if (item.webkitGetAsEntry != null && (entry = item.webkitGetAsEntry())) {
                    if (entry.isFile) result.push(this.addFile(item.getAsFile()));
                    else if (entry.isDirectory) // Append all files from that directory to files
                    result.push(this._addFilesFromDirectory(entry, entry.name));
                    else result.push(undefined);
                } else if (item.getAsFile != null) {
                    if (item.kind == null || item.kind === "file") result.push(this.addFile(item.getAsFile()));
                    else result.push(undefined);
                } else result.push(undefined);
            }
            return result;
        })();
    }
    // Goes through the directory, and adds each file it finds recursively
    _addFilesFromDirectory(directory, path) {
        let dirReader = directory.createReader();
        let errorHandler = (error)=>$3ed269f2f0fb224b$var$__guardMethod__(console, "log", (o)=>o.log(error)
            )
        ;
        var readEntries = ()=>{
            return dirReader.readEntries((entries)=>{
                if (entries.length > 0) {
                    for (let entry of entries){
                        if (entry.isFile) entry.file((file)=>{
                            if (this.options.ignoreHiddenFiles && file.name.substring(0, 1) === ".") return;
                            file.fullPath = `${path}/${file.name}`;
                            return this.addFile(file);
                        });
                        else if (entry.isDirectory) this._addFilesFromDirectory(entry, `${path}/${entry.name}`);
                    }
                    // Recursively call readEntries() again, since browser only handle
                    // the first 100 entries.
                    // See: https://developer.mozilla.org/en-US/docs/Web/API/DirectoryReader#readEntries
                    readEntries();
                }
                return null;
            }, errorHandler);
        };
        return readEntries();
    }
    // If `done()` is called without argument the file is accepted
    // If you call it with an error message, the file is rejected
    // (This allows for asynchronous validation)
    //
    // This function checks the filesize, and if the file.type passes the
    // `acceptedFiles` check.
    accept(file, done) {
        if (this.options.maxFilesize && file.size > this.options.maxFilesize * 1048576) done(this.options.dictFileTooBig.replace("{{filesize}}", Math.round(file.size / 1024 / 10.24) / 100).replace("{{maxFilesize}}", this.options.maxFilesize));
        else if (!$3ed269f2f0fb224b$export$2e2bcd8739ae039.isValidFile(file, this.options.acceptedFiles)) done(this.options.dictInvalidFileType);
        else if (this.options.maxFiles != null && this.getAcceptedFiles().length >= this.options.maxFiles) {
            done(this.options.dictMaxFilesExceeded.replace("{{maxFiles}}", this.options.maxFiles));
            this.emit("maxfilesexceeded", file);
        } else this.options.accept.call(this, file, done);
    }
    addFile(file) {
        file.upload = {
            uuid: $3ed269f2f0fb224b$export$2e2bcd8739ae039.uuidv4(),
            progress: 0,
            // Setting the total upload size to file.size for the beginning
            // It's actual different than the size to be transmitted.
            total: file.size,
            bytesSent: 0,
            filename: this._renameFile(file)
        };
        this.files.push(file);
        file.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.ADDED;
        this.emit("addedfile", file);
        this._enqueueThumbnail(file);
        this.accept(file, (error)=>{
            if (error) {
                file.accepted = false;
                this._errorProcessing([
                    file
                ], error); // Will set the file.status
            } else {
                file.accepted = true;
                if (this.options.autoQueue) this.enqueueFile(file);
                 // Will set .accepted = true
            }
            this._updateMaxFilesReachedClass();
        });
    }
    // Wrapper for enqueueFile
    enqueueFiles(files) {
        for (let file of files)this.enqueueFile(file);
        return null;
    }
    enqueueFile(file) {
        if (file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.ADDED && file.accepted === true) {
            file.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.QUEUED;
            if (this.options.autoProcessQueue) return setTimeout(()=>this.processQueue()
            , 0); // Deferring the call
        } else throw new Error("This file can't be queued because it has already been processed or was rejected.");
    }
    _enqueueThumbnail(file) {
        if (this.options.createImageThumbnails && file.type.match(/image.*/) && file.size <= this.options.maxThumbnailFilesize * 1048576) {
            this._thumbnailQueue.push(file);
            return setTimeout(()=>this._processThumbnailQueue()
            , 0); // Deferring the call
        }
    }
    _processThumbnailQueue() {
        if (this._processingThumbnail || this._thumbnailQueue.length === 0) return;
        this._processingThumbnail = true;
        let file = this._thumbnailQueue.shift();
        return this.createThumbnail(file, this.options.thumbnailWidth, this.options.thumbnailHeight, this.options.thumbnailMethod, true, (dataUrl)=>{
            this.emit("thumbnail", file, dataUrl);
            this._processingThumbnail = false;
            return this._processThumbnailQueue();
        });
    }
    // Can be called by the user to remove a file
    removeFile(file) {
        if (file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING) this.cancelUpload(file);
        this.files = $3ed269f2f0fb224b$var$without(this.files, file);
        this.emit("removedfile", file);
        if (this.files.length === 0) return this.emit("reset");
    }
    // Removes all files that aren't currently processed from the list
    removeAllFiles(cancelIfNecessary) {
        // Create a copy of files since removeFile() changes the @files array.
        if (cancelIfNecessary == null) cancelIfNecessary = false;
        for (let file of this.files.slice())if (file.status !== $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING || cancelIfNecessary) this.removeFile(file);
        return null;
    }
    // Resizes an image before it gets sent to the server. This function is the default behavior of
    // `options.transformFile` if `resizeWidth` or `resizeHeight` are set. The callback is invoked with
    // the resized blob.
    resizeImage(file, width, height, resizeMethod, callback) {
        return this.createThumbnail(file, width, height, resizeMethod, true, (dataUrl, canvas)=>{
            if (canvas == null) // The image has not been resized
            return callback(file);
            else {
                let { resizeMimeType: resizeMimeType  } = this.options;
                if (resizeMimeType == null) resizeMimeType = file.type;
                let resizedDataURL = canvas.toDataURL(resizeMimeType, this.options.resizeQuality);
                if (resizeMimeType === "image/jpeg" || resizeMimeType === "image/jpg") // Now add the original EXIF information
                resizedDataURL = $3ed269f2f0fb224b$var$ExifRestore.restore(file.dataURL, resizedDataURL);
                return callback($3ed269f2f0fb224b$export$2e2bcd8739ae039.dataURItoBlob(resizedDataURL));
            }
        });
    }
    createThumbnail(file, width, height, resizeMethod, fixOrientation, callback) {
        let fileReader = new FileReader();
        fileReader.onload = ()=>{
            file.dataURL = fileReader.result;
            // Don't bother creating a thumbnail for SVG images since they're vector
            if (file.type === "image/svg+xml") {
                if (callback != null) callback(fileReader.result);
                return;
            }
            this.createThumbnailFromUrl(file, width, height, resizeMethod, fixOrientation, callback);
        };
        fileReader.readAsDataURL(file);
    }
    // `mockFile` needs to have these attributes:
    //
    //     { name: 'name', size: 12345, imageUrl: '' }
    //
    // `callback` will be invoked when the image has been downloaded and displayed.
    // `crossOrigin` will be added to the `img` tag when accessing the file.
    displayExistingFile(mockFile, imageUrl, callback, crossOrigin, resizeThumbnail = true) {
        this.emit("addedfile", mockFile);
        this.emit("complete", mockFile);
        if (!resizeThumbnail) {
            this.emit("thumbnail", mockFile, imageUrl);
            if (callback) callback();
        } else {
            let onDone = (thumbnail)=>{
                this.emit("thumbnail", mockFile, thumbnail);
                if (callback) callback();
            };
            mockFile.dataURL = imageUrl;
            this.createThumbnailFromUrl(mockFile, this.options.thumbnailWidth, this.options.thumbnailHeight, this.options.thumbnailMethod, this.options.fixOrientation, onDone, crossOrigin);
        }
    }
    createThumbnailFromUrl(file, width, height, resizeMethod, fixOrientation, callback, crossOrigin) {
        // Not using `new Image` here because of a bug in latest Chrome versions.
        // See https://github.com/enyo/dropzone/pull/226
        let img = document.createElement("img");
        if (crossOrigin) img.crossOrigin = crossOrigin;
        // fixOrientation is not needed anymore with browsers handling imageOrientation
        fixOrientation = getComputedStyle(document.body)["imageOrientation"] == "from-image" ? false : fixOrientation;
        img.onload = ()=>{
            let loadExif = (callback)=>callback(1)
            ;
            if (typeof EXIF !== "undefined" && EXIF !== null && fixOrientation) loadExif = (callback)=>EXIF.getData(img, function() {
                    return callback(EXIF.getTag(this, "Orientation"));
                })
            ;
            return loadExif((orientation)=>{
                file.width = img.width;
                file.height = img.height;
                let resizeInfo = this.options.resize.call(this, file, width, height, resizeMethod);
                let canvas = document.createElement("canvas");
                let ctx = canvas.getContext("2d");
                canvas.width = resizeInfo.trgWidth;
                canvas.height = resizeInfo.trgHeight;
                if (orientation > 4) {
                    canvas.width = resizeInfo.trgHeight;
                    canvas.height = resizeInfo.trgWidth;
                }
                switch(orientation){
                    case 2:
                        // horizontal flip
                        ctx.translate(canvas.width, 0);
                        ctx.scale(-1, 1);
                        break;
                    case 3:
                        // 180° rotate left
                        ctx.translate(canvas.width, canvas.height);
                        ctx.rotate(Math.PI);
                        break;
                    case 4:
                        // vertical flip
                        ctx.translate(0, canvas.height);
                        ctx.scale(1, -1);
                        break;
                    case 5:
                        // vertical flip + 90 rotate right
                        ctx.rotate(0.5 * Math.PI);
                        ctx.scale(1, -1);
                        break;
                    case 6:
                        // 90° rotate right
                        ctx.rotate(0.5 * Math.PI);
                        ctx.translate(0, -canvas.width);
                        break;
                    case 7:
                        // horizontal flip + 90 rotate right
                        ctx.rotate(0.5 * Math.PI);
                        ctx.translate(canvas.height, -canvas.width);
                        ctx.scale(-1, 1);
                        break;
                    case 8:
                        // 90° rotate left
                        ctx.rotate(-0.5 * Math.PI);
                        ctx.translate(-canvas.height, 0);
                        break;
                }
                // This is a bugfix for iOS' scaling bug.
                $3ed269f2f0fb224b$var$drawImageIOSFix(ctx, img, resizeInfo.srcX != null ? resizeInfo.srcX : 0, resizeInfo.srcY != null ? resizeInfo.srcY : 0, resizeInfo.srcWidth, resizeInfo.srcHeight, resizeInfo.trgX != null ? resizeInfo.trgX : 0, resizeInfo.trgY != null ? resizeInfo.trgY : 0, resizeInfo.trgWidth, resizeInfo.trgHeight);
                let thumbnail = canvas.toDataURL("image/png");
                if (callback != null) return callback(thumbnail, canvas);
            });
        };
        if (callback != null) img.onerror = callback;
        return img.src = file.dataURL;
    }
    // Goes through the queue and processes files if there aren't too many already.
    processQueue() {
        let { parallelUploads: parallelUploads  } = this.options;
        let processingLength = this.getUploadingFiles().length;
        let i = processingLength;
        // There are already at least as many files uploading than should be
        if (processingLength >= parallelUploads) return;
        let queuedFiles = this.getQueuedFiles();
        if (!(queuedFiles.length > 0)) return;
        if (this.options.uploadMultiple) // The files should be uploaded in one request
        return this.processFiles(queuedFiles.slice(0, parallelUploads - processingLength));
        else while(i < parallelUploads){
            if (!queuedFiles.length) return;
             // Nothing left to process
            this.processFile(queuedFiles.shift());
            i++;
        }
    }
    // Wrapper for `processFiles`
    processFile(file) {
        return this.processFiles([
            file
        ]);
    }
    // Loads the file, then calls finishedLoading()
    processFiles(files) {
        for (let file of files){
            file.processing = true; // Backwards compatibility
            file.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING;
            this.emit("processing", file);
        }
        if (this.options.uploadMultiple) this.emit("processingmultiple", files);
        return this.uploadFiles(files);
    }
    _getFilesWithXhr(xhr) {
        let files;
        return files = this.files.filter((file)=>file.xhr === xhr
        ).map((file)=>file
        );
    }
    // Cancels the file upload and sets the status to CANCELED
    // **if** the file is actually being uploaded.
    // If it's still in the queue, the file is being removed from it and the status
    // set to CANCELED.
    cancelUpload(file) {
        if (file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING) {
            let groupedFiles = this._getFilesWithXhr(file.xhr);
            for (let groupedFile of groupedFiles)groupedFile.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.CANCELED;
            if (typeof file.xhr !== "undefined") file.xhr.abort();
            for (let groupedFile1 of groupedFiles)this.emit("canceled", groupedFile1);
            if (this.options.uploadMultiple) this.emit("canceledmultiple", groupedFiles);
        } else if (file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.ADDED || file.status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.QUEUED) {
            file.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.CANCELED;
            this.emit("canceled", file);
            if (this.options.uploadMultiple) this.emit("canceledmultiple", [
                file
            ]);
        }
        if (this.options.autoProcessQueue) return this.processQueue();
    }
    resolveOption(option, ...args) {
        if (typeof option === "function") return option.apply(this, args);
        return option;
    }
    uploadFile(file) {
        return this.uploadFiles([
            file
        ]);
    }
    uploadFiles(files) {
        this._transformFiles(files, (transformedFiles)=>{
            if (this.options.chunking) {
                // Chunking is not allowed to be used with `uploadMultiple` so we know
                // that there is only __one__file.
                let transformedFile = transformedFiles[0];
                files[0].upload.chunked = this.options.chunking && (this.options.forceChunking || transformedFile.size > this.options.chunkSize);
                files[0].upload.totalChunkCount = Math.ceil(transformedFile.size / this.options.chunkSize);
            }
            if (files[0].upload.chunked) {
                // This file should be sent in chunks!
                // If the chunking option is set, we **know** that there can only be **one** file, since
                // uploadMultiple is not allowed with this option.
                let file = files[0];
                let transformedFile = transformedFiles[0];
                let startedChunkCount = 0;
                file.upload.chunks = [];
                let handleNextChunk = ()=>{
                    let chunkIndex = 0;
                    // Find the next item in file.upload.chunks that is not defined yet.
                    while(file.upload.chunks[chunkIndex] !== undefined)chunkIndex++;
                    // This means, that all chunks have already been started.
                    if (chunkIndex >= file.upload.totalChunkCount) return;
                    startedChunkCount++;
                    let start = chunkIndex * this.options.chunkSize;
                    let end = Math.min(start + this.options.chunkSize, transformedFile.size);
                    let dataBlock = {
                        name: this._getParamName(0),
                        data: transformedFile.webkitSlice ? transformedFile.webkitSlice(start, end) : transformedFile.slice(start, end),
                        filename: file.upload.filename,
                        chunkIndex: chunkIndex
                    };
                    file.upload.chunks[chunkIndex] = {
                        file: file,
                        index: chunkIndex,
                        dataBlock: dataBlock,
                        status: $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING,
                        progress: 0,
                        retries: 0
                    };
                    this._uploadData(files, [
                        dataBlock
                    ]);
                };
                file.upload.finishedChunkUpload = (chunk, response)=>{
                    let allFinished = true;
                    chunk.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.SUCCESS;
                    // Clear the data from the chunk
                    chunk.dataBlock = null;
                    chunk.response = chunk.xhr.responseText;
                    chunk.responseHeaders = chunk.xhr.getAllResponseHeaders();
                    // Leaving this reference to xhr will cause memory leaks.
                    chunk.xhr = null;
                    for(let i = 0; i < file.upload.totalChunkCount; i++){
                        if (file.upload.chunks[i] === undefined) return handleNextChunk();
                        if (file.upload.chunks[i].status !== $3ed269f2f0fb224b$export$2e2bcd8739ae039.SUCCESS) allFinished = false;
                    }
                    if (allFinished) this.options.chunksUploaded(file, ()=>{
                        this._finished(files, response, null);
                    });
                };
                if (this.options.parallelChunkUploads) for(let i = 0; i < file.upload.totalChunkCount; i++)handleNextChunk();
                else handleNextChunk();
            } else {
                let dataBlocks = [];
                for(let i = 0; i < files.length; i++)dataBlocks[i] = {
                    name: this._getParamName(i),
                    data: transformedFiles[i],
                    filename: files[i].upload.filename
                };
                this._uploadData(files, dataBlocks);
            }
        });
    }
    /// Returns the right chunk for given file and xhr
    _getChunk(file, xhr) {
        for(let i = 0; i < file.upload.totalChunkCount; i++){
            if (file.upload.chunks[i] !== undefined && file.upload.chunks[i].xhr === xhr) return file.upload.chunks[i];
        }
    }
    // This function actually uploads the file(s) to the server.
    //
    //  If dataBlocks contains the actual data to upload (meaning, that this could
    // either be transformed files, or individual chunks for chunked upload) then
    // they will be used for the actual data to upload.
    _uploadData(files, dataBlocks) {
        let xhr = new XMLHttpRequest();
        // Put the xhr object in the file objects to be able to reference it later.
        for (let file of files)file.xhr = xhr;
        if (files[0].upload.chunked) // Put the xhr object in the right chunk object, so it can be associated
        // later, and found with _getChunk.
        files[0].upload.chunks[dataBlocks[0].chunkIndex].xhr = xhr;
        let method = this.resolveOption(this.options.method, files, dataBlocks);
        let url = this.resolveOption(this.options.url, files, dataBlocks);
        xhr.open(method, url, true);
        // Setting the timeout after open because of IE11 issue: https://gitlab.com/meno/dropzone/issues/8
        let timeout = this.resolveOption(this.options.timeout, files);
        if (timeout) xhr.timeout = this.resolveOption(this.options.timeout, files);
        // Has to be after `.open()`. See https://github.com/enyo/dropzone/issues/179
        xhr.withCredentials = !!this.options.withCredentials;
        xhr.onload = (e)=>{
            this._finishedUploading(files, xhr, e);
        };
        xhr.ontimeout = ()=>{
            this._handleUploadError(files, xhr, `Request timedout after ${this.options.timeout / 1000} seconds`);
        };
        xhr.onerror = ()=>{
            this._handleUploadError(files, xhr);
        };
        // Some browsers do not have the .upload property
        let progressObj = xhr.upload != null ? xhr.upload : xhr;
        progressObj.onprogress = (e)=>this._updateFilesUploadProgress(files, xhr, e)
        ;
        let headers = this.options.defaultHeaders ? {
            Accept: "application/json",
            "Cache-Control": "no-cache",
            "X-Requested-With": "XMLHttpRequest"
        } : {
        };
        if (this.options.binaryBody) headers["Content-Type"] = files[0].type;
        if (this.options.headers) (0,just_extend__WEBPACK_IMPORTED_MODULE_0__["default"])(headers, this.options.headers);
        for(let headerName in headers){
            let headerValue = headers[headerName];
            if (headerValue) xhr.setRequestHeader(headerName, headerValue);
        }
        if (this.options.binaryBody) {
            // Since the file is going to be sent as binary body, it doesn't make
            // any sense to generate `FormData` for it.
            for (let file of files)this.emit("sending", file, xhr);
            if (this.options.uploadMultiple) this.emit("sendingmultiple", files, xhr);
            this.submitRequest(xhr, null, files);
        } else {
            let formData = new FormData();
            // Adding all @options parameters
            if (this.options.params) {
                let additionalParams = this.options.params;
                if (typeof additionalParams === "function") additionalParams = additionalParams.call(this, files, xhr, files[0].upload.chunked ? this._getChunk(files[0], xhr) : null);
                for(let key in additionalParams){
                    let value = additionalParams[key];
                    if (Array.isArray(value)) // The additional parameter contains an array,
                    // so lets iterate over it to attach each value
                    // individually.
                    for(let i = 0; i < value.length; i++)formData.append(key, value[i]);
                    else formData.append(key, value);
                }
            }
            // Let the user add additional data if necessary
            for (let file of files)this.emit("sending", file, xhr, formData);
            if (this.options.uploadMultiple) this.emit("sendingmultiple", files, xhr, formData);
            this._addFormElementData(formData);
            // Finally add the files
            // Has to be last because some servers (eg: S3) expect the file to be the last parameter
            for(let i = 0; i < dataBlocks.length; i++){
                let dataBlock = dataBlocks[i];
                formData.append(dataBlock.name, dataBlock.data, dataBlock.filename);
            }
            this.submitRequest(xhr, formData, files);
        }
    }
    // Transforms all files with this.options.transformFile and invokes done with the transformed files when done.
    _transformFiles(files, done) {
        let transformedFiles = [];
        // Clumsy way of handling asynchronous calls, until I get to add a proper Future library.
        let doneCounter = 0;
        for(let i = 0; i < files.length; i++)this.options.transformFile.call(this, files[i], (transformedFile)=>{
            transformedFiles[i] = transformedFile;
            if (++doneCounter === files.length) done(transformedFiles);
        });
    }
    // Takes care of adding other input elements of the form to the AJAX request
    _addFormElementData(formData) {
        // Take care of other input elements
        if (this.element.tagName === "FORM") for (let input of this.element.querySelectorAll("input, textarea, select, button")){
            let inputName = input.getAttribute("name");
            let inputType = input.getAttribute("type");
            if (inputType) inputType = inputType.toLowerCase();
            // If the input doesn't have a name, we can't use it.
            if (typeof inputName === "undefined" || inputName === null) continue;
            if (input.tagName === "SELECT" && input.hasAttribute("multiple")) {
                // Possibly multiple values
                for (let option of input.options)if (option.selected) formData.append(inputName, option.value);
            } else if (!inputType || inputType !== "checkbox" && inputType !== "radio" || input.checked) formData.append(inputName, input.value);
        }
    }
    // Invoked when there is new progress information about given files.
    // If e is not provided, it is assumed that the upload is finished.
    _updateFilesUploadProgress(files, xhr, e) {
        if (!files[0].upload.chunked) // Handle file uploads without chunking
        for (let file of files){
            if (file.upload.total && file.upload.bytesSent && file.upload.bytesSent == file.upload.total) continue;
            if (e) {
                file.upload.progress = 100 * e.loaded / e.total;
                file.upload.total = e.total;
                file.upload.bytesSent = e.loaded;
            } else {
                // No event, so we're at 100%
                file.upload.progress = 100;
                file.upload.bytesSent = file.upload.total;
            }
            this.emit("uploadprogress", file, file.upload.progress, file.upload.bytesSent);
        }
        else {
            // Handle chunked file uploads
            // Chunked upload is not compatible with uploading multiple files in one
            // request, so we know there's only one file.
            let file = files[0];
            // Since this is a chunked upload, we need to update the appropriate chunk
            // progress.
            let chunk = this._getChunk(file, xhr);
            if (e) {
                chunk.progress = 100 * e.loaded / e.total;
                chunk.total = e.total;
                chunk.bytesSent = e.loaded;
            } else {
                // No event, so we're at 100%
                chunk.progress = 100;
                chunk.bytesSent = chunk.total;
            }
            // Now tally the *file* upload progress from its individual chunks
            file.upload.progress = 0;
            file.upload.total = 0;
            file.upload.bytesSent = 0;
            for(let i = 0; i < file.upload.totalChunkCount; i++)if (file.upload.chunks[i] && typeof file.upload.chunks[i].progress !== "undefined") {
                file.upload.progress += file.upload.chunks[i].progress;
                file.upload.total += file.upload.chunks[i].total;
                file.upload.bytesSent += file.upload.chunks[i].bytesSent;
            }
            // Since the process is a percentage, we need to divide by the amount of
            // chunks we've used.
            file.upload.progress = file.upload.progress / file.upload.totalChunkCount;
            this.emit("uploadprogress", file, file.upload.progress, file.upload.bytesSent);
        }
    }
    _finishedUploading(files, xhr, e) {
        let response;
        if (files[0].status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.CANCELED) return;
        if (xhr.readyState !== 4) return;
        if (xhr.responseType !== "arraybuffer" && xhr.responseType !== "blob") {
            response = xhr.responseText;
            if (xhr.getResponseHeader("content-type") && ~xhr.getResponseHeader("content-type").indexOf("application/json")) try {
                response = JSON.parse(response);
            } catch (error) {
                e = error;
                response = "Invalid JSON response from server.";
            }
        }
        this._updateFilesUploadProgress(files, xhr);
        if (!(200 <= xhr.status && xhr.status < 300)) this._handleUploadError(files, xhr, response);
        else if (files[0].upload.chunked) files[0].upload.finishedChunkUpload(this._getChunk(files[0], xhr), response);
        else this._finished(files, response, e);
    }
    _handleUploadError(files, xhr, response) {
        if (files[0].status === $3ed269f2f0fb224b$export$2e2bcd8739ae039.CANCELED) return;
        if (files[0].upload.chunked && this.options.retryChunks) {
            let chunk = this._getChunk(files[0], xhr);
            if ((chunk.retries++) < this.options.retryChunksLimit) {
                this._uploadData(files, [
                    chunk.dataBlock
                ]);
                return;
            } else console.warn("Retried this chunk too often. Giving up.");
        }
        this._errorProcessing(files, response || this.options.dictResponseError.replace("{{statusCode}}", xhr.status), xhr);
    }
    submitRequest(xhr, formData, files) {
        if (xhr.readyState != 1) {
            console.warn("Cannot send this request because the XMLHttpRequest.readyState is not OPENED.");
            return;
        }
        if (this.options.binaryBody) {
            if (files[0].upload.chunked) {
                const chunk = this._getChunk(files[0], xhr);
                xhr.send(chunk.dataBlock.data);
            } else xhr.send(files[0]);
        } else xhr.send(formData);
    }
    // Called internally when processing is finished.
    // Individual callbacks have to be called in the appropriate sections.
    _finished(files, responseText, e) {
        for (let file of files){
            file.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.SUCCESS;
            this.emit("success", file, responseText, e);
            this.emit("complete", file);
        }
        if (this.options.uploadMultiple) {
            this.emit("successmultiple", files, responseText, e);
            this.emit("completemultiple", files);
        }
        if (this.options.autoProcessQueue) return this.processQueue();
    }
    // Called internally when processing is finished.
    // Individual callbacks have to be called in the appropriate sections.
    _errorProcessing(files, message, xhr) {
        for (let file of files){
            file.status = $3ed269f2f0fb224b$export$2e2bcd8739ae039.ERROR;
            this.emit("error", file, message, xhr);
            this.emit("complete", file);
        }
        if (this.options.uploadMultiple) {
            this.emit("errormultiple", files, message, xhr);
            this.emit("completemultiple", files);
        }
        if (this.options.autoProcessQueue) return this.processQueue();
    }
    static uuidv4() {
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c) {
            let r = Math.random() * 16 | 0, v = c === "x" ? r : r & 3 | 8;
            return v.toString(16);
        });
    }
    constructor(el, options){
        super();
        let fallback, left;
        this.element = el;
        this.clickableElements = [];
        this.listeners = [];
        this.files = []; // All files
        if (typeof this.element === "string") this.element = document.querySelector(this.element);
        // Not checking if instance of HTMLElement or Element since IE9 is extremely weird.
        if (!this.element || this.element.nodeType == null) throw new Error("Invalid dropzone element.");
        if (this.element.dropzone) throw new Error("Dropzone already attached.");
        // Now add this dropzone to the instances.
        $3ed269f2f0fb224b$export$2e2bcd8739ae039.instances.push(this);
        // Put the dropzone inside the element itself.
        this.element.dropzone = this;
        let elementOptions = (left = $3ed269f2f0fb224b$export$2e2bcd8739ae039.optionsForElement(this.element)) != null ? left : {
        };
        this.options = (0,just_extend__WEBPACK_IMPORTED_MODULE_0__["default"])(true, {
        }, $4ca367182776f80b$export$2e2bcd8739ae039, elementOptions, options != null ? options : {
        });
        this.options.previewTemplate = this.options.previewTemplate.replace(/\n*/g, "");
        // If the browser failed, just call the fallback and leave
        if (this.options.forceFallback || !$3ed269f2f0fb224b$export$2e2bcd8739ae039.isBrowserSupported()) return this.options.fallback.call(this);
        // @options.url = @element.getAttribute "action" unless @options.url?
        if (this.options.url == null) this.options.url = this.element.getAttribute("action");
        if (!this.options.url) throw new Error("No URL provided.");
        if (this.options.acceptedFiles && this.options.acceptedMimeTypes) throw new Error("You can't provide both 'acceptedFiles' and 'acceptedMimeTypes'. 'acceptedMimeTypes' is deprecated.");
        if (this.options.uploadMultiple && this.options.chunking) throw new Error("You cannot set both: uploadMultiple and chunking.");
        if (this.options.binaryBody && this.options.uploadMultiple) throw new Error("You cannot set both: binaryBody and uploadMultiple.");
        // Backwards compatibility
        if (this.options.acceptedMimeTypes) {
            this.options.acceptedFiles = this.options.acceptedMimeTypes;
            delete this.options.acceptedMimeTypes;
        }
        // Backwards compatibility
        if (this.options.renameFilename != null) this.options.renameFile = (file)=>this.options.renameFilename.call(this, file.name, file)
        ;
        if (typeof this.options.method === "string") this.options.method = this.options.method.toUpperCase();
        if ((fallback = this.getExistingFallback()) && fallback.parentNode) // Remove the fallback
        fallback.parentNode.removeChild(fallback);
        // Display previews in the previewsContainer element or the Dropzone element unless explicitly set to false
        if (this.options.previewsContainer !== false) {
            if (this.options.previewsContainer) this.previewsContainer = $3ed269f2f0fb224b$export$2e2bcd8739ae039.getElement(this.options.previewsContainer, "previewsContainer");
            else this.previewsContainer = this.element;
        }
        if (this.options.clickable) {
            if (this.options.clickable === true) this.clickableElements = [
                this.element
            ];
            else this.clickableElements = $3ed269f2f0fb224b$export$2e2bcd8739ae039.getElements(this.options.clickable, "clickable");
        }
        this.init();
    }
}
$3ed269f2f0fb224b$export$2e2bcd8739ae039.initClass();
// This is a map of options for your different dropzones. Add configurations
// to this object for your different dropzone elemens.
//
// Example:
//
//     Dropzone.options.myDropzoneElementId = { maxFilesize: 1 };
//
// And in html:
//
//     <form action="/upload" id="my-dropzone-element-id" class="dropzone"></form>
$3ed269f2f0fb224b$export$2e2bcd8739ae039.options = {
};
// Returns the options for an element or undefined if none available.
$3ed269f2f0fb224b$export$2e2bcd8739ae039.optionsForElement = function(element) {
    // Get the `Dropzone.options.elementId` for this element if it exists
    if (element.getAttribute("id")) return $3ed269f2f0fb224b$export$2e2bcd8739ae039.options[$3ed269f2f0fb224b$var$camelize(element.getAttribute("id"))];
    else return undefined;
};
// Holds a list of all dropzone instances
$3ed269f2f0fb224b$export$2e2bcd8739ae039.instances = [];
// Returns the dropzone for given element if any
$3ed269f2f0fb224b$export$2e2bcd8739ae039.forElement = function(element) {
    if (typeof element === "string") element = document.querySelector(element);
    if ((element != null ? element.dropzone : undefined) == null) throw new Error("No Dropzone found for given element. This is probably because you're trying to access it before Dropzone had the time to initialize. Use the `init` option to setup any additional observers on your Dropzone.");
    return element.dropzone;
};
// Looks for all .dropzone elements and creates a dropzone for them
$3ed269f2f0fb224b$export$2e2bcd8739ae039.discover = function() {
    let dropzones;
    if (document.querySelectorAll) dropzones = document.querySelectorAll(".dropzone");
    else {
        dropzones = [];
        // IE :(
        let checkElements = (elements)=>(()=>{
                let result = [];
                for (let el of elements)if (/(^| )dropzone($| )/.test(el.className)) result.push(dropzones.push(el));
                else result.push(undefined);
                return result;
            })()
        ;
        checkElements(document.getElementsByTagName("div"));
        checkElements(document.getElementsByTagName("form"));
    }
    return (()=>{
        let result = [];
        for (let dropzone of dropzones)// Create a dropzone unless auto discover has been disabled for specific element
        if ($3ed269f2f0fb224b$export$2e2bcd8739ae039.optionsForElement(dropzone) !== false) result.push(new $3ed269f2f0fb224b$export$2e2bcd8739ae039(dropzone));
        else result.push(undefined);
        return result;
    })();
};
// Some browsers support drag and drog functionality, but not correctly.
//
// So I created a blocklist of userAgents. Yes, yes. Browser sniffing, I know.
// But what to do when browsers *theoretically* support an API, but crash
// when using it.
//
// This is a list of regular expressions tested against navigator.userAgent
//
// ** It should only be used on browser that *do* support the API, but
// incorrectly **
$3ed269f2f0fb224b$export$2e2bcd8739ae039.blockedBrowsers = [
    // The mac os and windows phone version of opera 12 seems to have a problem with the File drag'n'drop API.
    /opera.*(Macintosh|Windows Phone).*version\/12/i, 
];
// Checks if the browser is supported
$3ed269f2f0fb224b$export$2e2bcd8739ae039.isBrowserSupported = function() {
    let capableBrowser = true;
    if (window.File && window.FileReader && window.FileList && window.Blob && window.FormData && document.querySelector) {
        if (!("classList" in document.createElement("a"))) capableBrowser = false;
        else {
            if ($3ed269f2f0fb224b$export$2e2bcd8739ae039.blacklistedBrowsers !== undefined) // Since this has been renamed, this makes sure we don't break older
            // configuration.
            $3ed269f2f0fb224b$export$2e2bcd8739ae039.blockedBrowsers = $3ed269f2f0fb224b$export$2e2bcd8739ae039.blacklistedBrowsers;
            // The browser supports the API, but may be blocked.
            for (let regex of $3ed269f2f0fb224b$export$2e2bcd8739ae039.blockedBrowsers)if (regex.test(navigator.userAgent)) {
                capableBrowser = false;
                continue;
            }
        }
    } else capableBrowser = false;
    return capableBrowser;
};
$3ed269f2f0fb224b$export$2e2bcd8739ae039.dataURItoBlob = function(dataURI) {
    // convert base64 to raw binary data held in a string
    // doesn't handle URLEncoded DataURIs - see SO answer #6850276 for code that does this
    let byteString = atob(dataURI.split(",")[1]);
    // separate out the mime component
    let mimeString = dataURI.split(",")[0].split(":")[1].split(";")[0];
    // write the bytes of the string to an ArrayBuffer
    let ab = new ArrayBuffer(byteString.length);
    let ia = new Uint8Array(ab);
    for(let i = 0, end = byteString.length, asc = 0 <= end; asc ? i <= end : i >= end; asc ? i++ : i--)ia[i] = byteString.charCodeAt(i);
    // write the ArrayBuffer to a blob
    return new Blob([
        ab
    ], {
        type: mimeString
    });
};
// Returns an array without the rejected item
const $3ed269f2f0fb224b$var$without = (list, rejectedItem)=>list.filter((item)=>item !== rejectedItem
    ).map((item)=>item
    )
;
// abc-def_ghi -> abcDefGhi
const $3ed269f2f0fb224b$var$camelize = (str)=>str.replace(/[\-_](\w)/g, (match)=>match.charAt(1).toUpperCase()
    )
;
// Creates an element from string
$3ed269f2f0fb224b$export$2e2bcd8739ae039.createElement = function(string) {
    let div = document.createElement("div");
    div.innerHTML = string;
    return div.childNodes[0];
};
// Tests if given element is inside (or simply is) the container
$3ed269f2f0fb224b$export$2e2bcd8739ae039.elementInside = function(element, container) {
    if (element === container) return true;
     // Coffeescript doesn't support do/while loops
    while(element = element.parentNode){
        if (element === container) return true;
    }
    return false;
};
$3ed269f2f0fb224b$export$2e2bcd8739ae039.getElement = function(el, name) {
    let element;
    if (typeof el === "string") element = document.querySelector(el);
    else if (el.nodeType != null) element = el;
    if (element == null) throw new Error(`Invalid \`${name}\` option provided. Please provide a CSS selector or a plain HTML element.`);
    return element;
};
$3ed269f2f0fb224b$export$2e2bcd8739ae039.getElements = function(els, name) {
    let el, elements;
    if (els instanceof Array) {
        elements = [];
        try {
            for (el of els)elements.push(this.getElement(el, name));
        } catch (e) {
            elements = null;
        }
    } else if (typeof els === "string") {
        elements = [];
        for (el of document.querySelectorAll(els))elements.push(el);
    } else if (els.nodeType != null) elements = [
        els
    ];
    if (elements == null || !elements.length) throw new Error(`Invalid \`${name}\` option provided. Please provide a CSS selector, a plain HTML element or a list of those.`);
    return elements;
};
// Asks the user the question and calls accepted or rejected accordingly
//
// The default implementation just uses `window.confirm` and then calls the
// appropriate callback.
$3ed269f2f0fb224b$export$2e2bcd8739ae039.confirm = function(question, accepted, rejected) {
    if (window.confirm(question)) return accepted();
    else if (rejected != null) return rejected();
};
// Validates the mime type like this:
//
// https://developer.mozilla.org/en-US/docs/HTML/Element/input#attr-accept
$3ed269f2f0fb224b$export$2e2bcd8739ae039.isValidFile = function(file, acceptedFiles) {
    if (!acceptedFiles) return true;
     // If there are no accepted mime types, it's OK
    acceptedFiles = acceptedFiles.split(",");
    let mimeType = file.type;
    let baseMimeType = mimeType.replace(/\/.*$/, "");
    for (let validType of acceptedFiles){
        validType = validType.trim();
        if (validType.charAt(0) === ".") {
            if (file.name.toLowerCase().indexOf(validType.toLowerCase(), file.name.length - validType.length) !== -1) return true;
        } else if (/\/\*$/.test(validType)) {
            // This is something like a image/* mime type
            if (baseMimeType === validType.replace(/\/.*$/, "")) return true;
        } else {
            if (mimeType === validType) return true;
        }
    }
    return false;
};
// Augment jQuery
if (typeof jQuery !== "undefined" && jQuery !== null) jQuery.fn.dropzone = function(options) {
    return this.each(function() {
        return new $3ed269f2f0fb224b$export$2e2bcd8739ae039(this, options);
    });
};
// Dropzone file status codes
$3ed269f2f0fb224b$export$2e2bcd8739ae039.ADDED = "added";
$3ed269f2f0fb224b$export$2e2bcd8739ae039.QUEUED = "queued";
// For backwards compatibility. Now, if a file is accepted, it's either queued
// or uploading.
$3ed269f2f0fb224b$export$2e2bcd8739ae039.ACCEPTED = $3ed269f2f0fb224b$export$2e2bcd8739ae039.QUEUED;
$3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING = "uploading";
$3ed269f2f0fb224b$export$2e2bcd8739ae039.PROCESSING = $3ed269f2f0fb224b$export$2e2bcd8739ae039.UPLOADING; // alias
$3ed269f2f0fb224b$export$2e2bcd8739ae039.CANCELED = "canceled";
$3ed269f2f0fb224b$export$2e2bcd8739ae039.ERROR = "error";
$3ed269f2f0fb224b$export$2e2bcd8739ae039.SUCCESS = "success";
/*

 Bugfix for iOS 6 and 7
 Source: http://stackoverflow.com/questions/11929099/html5-canvas-drawimage-ratio-bug-ios
 based on the work of https://github.com/stomita/ios-imagefile-megapixel

 */ // Detecting vertical squash in loaded image.
// Fixes a bug which squash image vertically while drawing into canvas for some images.
// This is a bug in iOS6 devices. This function from https://github.com/stomita/ios-imagefile-megapixel
let $3ed269f2f0fb224b$var$detectVerticalSquash = function(img) {
    let iw = img.naturalWidth;
    let ih = img.naturalHeight;
    let canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = ih;
    let ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    let { data: data  } = ctx.getImageData(1, 0, 1, ih);
    // search image edge pixel position in case it is squashed vertically.
    let sy = 0;
    let ey = ih;
    let py = ih;
    while(py > sy){
        let alpha = data[(py - 1) * 4 + 3];
        if (alpha === 0) ey = py;
        else sy = py;
        py = ey + sy >> 1;
    }
    let ratio = py / ih;
    if (ratio === 0) return 1;
    else return ratio;
};
// A replacement for context.drawImage
// (args are for source and destination).
var $3ed269f2f0fb224b$var$drawImageIOSFix = function(ctx, img, sx, sy, sw, sh, dx, dy, dw, dh) {
    let vertSquashRatio = $3ed269f2f0fb224b$var$detectVerticalSquash(img);
    return ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh / vertSquashRatio);
};
// Based on MinifyJpeg
// Source: http://www.perry.cz/files/ExifRestorer.js
// http://elicon.blog57.fc2.com/blog-entry-206.html
class $3ed269f2f0fb224b$var$ExifRestore {
    static initClass() {
        this.KEY_STR = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    }
    static encode64(input) {
        let output = "";
        let chr1 = undefined;
        let chr2 = undefined;
        let chr3 = "";
        let enc1 = undefined;
        let enc2 = undefined;
        let enc3 = undefined;
        let enc4 = "";
        let i = 0;
        while(true){
            chr1 = input[i++];
            chr2 = input[i++];
            chr3 = input[i++];
            enc1 = chr1 >> 2;
            enc2 = (chr1 & 3) << 4 | chr2 >> 4;
            enc3 = (chr2 & 15) << 2 | chr3 >> 6;
            enc4 = chr3 & 63;
            if (isNaN(chr2)) enc3 = enc4 = 64;
            else if (isNaN(chr3)) enc4 = 64;
            output = output + this.KEY_STR.charAt(enc1) + this.KEY_STR.charAt(enc2) + this.KEY_STR.charAt(enc3) + this.KEY_STR.charAt(enc4);
            chr1 = chr2 = chr3 = "";
            enc1 = enc2 = enc3 = enc4 = "";
            if (!(i < input.length)) break;
        }
        return output;
    }
    static restore(origFileBase64, resizedFileBase64) {
        if (!origFileBase64.match("data:image/jpeg;base64,")) return resizedFileBase64;
        let rawImage = this.decode64(origFileBase64.replace("data:image/jpeg;base64,", ""));
        let segments = this.slice2Segments(rawImage);
        let image = this.exifManipulation(resizedFileBase64, segments);
        return `data:image/jpeg;base64,${this.encode64(image)}`;
    }
    static exifManipulation(resizedFileBase64, segments) {
        let exifArray = this.getExifArray(segments);
        let newImageArray = this.insertExif(resizedFileBase64, exifArray);
        let aBuffer = new Uint8Array(newImageArray);
        return aBuffer;
    }
    static getExifArray(segments) {
        let seg = undefined;
        let x = 0;
        while(x < segments.length){
            seg = segments[x];
            if (seg[0] === 255 & seg[1] === 225) return seg;
            x++;
        }
        return [];
    }
    static insertExif(resizedFileBase64, exifArray) {
        let imageData = resizedFileBase64.replace("data:image/jpeg;base64,", "");
        let buf = this.decode64(imageData);
        let separatePoint = buf.indexOf(255, 3);
        let mae = buf.slice(0, separatePoint);
        let ato = buf.slice(separatePoint);
        let array = mae;
        array = array.concat(exifArray);
        array = array.concat(ato);
        return array;
    }
    static slice2Segments(rawImageArray) {
        let head = 0;
        let segments = [];
        while(true){
            var length;
            if (rawImageArray[head] === 255 & rawImageArray[head + 1] === 218) break;
            if (rawImageArray[head] === 255 & rawImageArray[head + 1] === 216) head += 2;
            else {
                length = rawImageArray[head + 2] * 256 + rawImageArray[head + 3];
                let endPoint = head + length + 2;
                let seg = rawImageArray.slice(head, endPoint);
                segments.push(seg);
                head = endPoint;
            }
            if (head > rawImageArray.length) break;
        }
        return segments;
    }
    static decode64(input) {
        let output = "";
        let chr1 = undefined;
        let chr2 = undefined;
        let chr3 = "";
        let enc1 = undefined;
        let enc2 = undefined;
        let enc3 = undefined;
        let enc4 = "";
        let i = 0;
        let buf = [];
        // remove all characters that are not A-Z, a-z, 0-9, +, /, or =
        let base64test = /[^A-Za-z0-9\+\/\=]/g;
        if (base64test.exec(input)) console.warn("There were invalid base64 characters in the input text.\nValid base64 characters are A-Z, a-z, 0-9, '+', '/',and '='\nExpect errors in decoding.");
        input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");
        while(true){
            enc1 = this.KEY_STR.indexOf(input.charAt(i++));
            enc2 = this.KEY_STR.indexOf(input.charAt(i++));
            enc3 = this.KEY_STR.indexOf(input.charAt(i++));
            enc4 = this.KEY_STR.indexOf(input.charAt(i++));
            chr1 = enc1 << 2 | enc2 >> 4;
            chr2 = (enc2 & 15) << 4 | enc3 >> 2;
            chr3 = (enc3 & 3) << 6 | enc4;
            buf.push(chr1);
            if (enc3 !== 64) buf.push(chr2);
            if (enc4 !== 64) buf.push(chr3);
            chr1 = chr2 = chr3 = "";
            enc1 = enc2 = enc3 = enc4 = "";
            if (!(i < input.length)) break;
        }
        return buf;
    }
}
$3ed269f2f0fb224b$var$ExifRestore.initClass();
/*
 * contentloaded.js
 *
 * Author: Diego Perini (diego.perini at gmail.com)
 * Summary: cross-browser wrapper for DOMContentLoaded
 * Updated: 20101020
 * License: MIT
 * Version: 1.2
 *
 * URL:
 * http://javascript.nwbox.com/ContentLoaded/
 * http://javascript.nwbox.com/ContentLoaded/MIT-LICENSE
 */ // @win window reference
// @fn function reference
let $3ed269f2f0fb224b$var$contentLoaded = function(win, fn) {
    let done = false;
    let top = true;
    let doc = win.document;
    let root = doc.documentElement;
    let add = doc.addEventListener ? "addEventListener" : "attachEvent";
    let rem = doc.addEventListener ? "removeEventListener" : "detachEvent";
    let pre = doc.addEventListener ? "" : "on";
    var init = function(e) {
        if (e.type === "readystatechange" && doc.readyState !== "complete") return;
        (e.type === "load" ? win : doc)[rem](pre + e.type, init, false);
        if (!done && (done = true)) return fn.call(win, e.type || e);
    };
    var poll = function() {
        try {
            root.doScroll("left");
        } catch (e) {
            setTimeout(poll, 50);
            return;
        }
        return init("poll");
    };
    if (doc.readyState !== "complete") {
        if (doc.createEventObject && root.doScroll) {
            try {
                top = !win.frameElement;
            } catch (error) {
            }
            if (top) poll();
        }
        doc[add](pre + "DOMContentLoaded", init, false);
        doc[add](pre + "readystatechange", init, false);
        return win[add](pre + "load", init, false);
    }
};
function $3ed269f2f0fb224b$var$__guard__(value, transform) {
    return typeof value !== "undefined" && value !== null ? transform(value) : undefined;
}
function $3ed269f2f0fb224b$var$__guardMethod__(obj, methodName, transform) {
    if (typeof obj !== "undefined" && obj !== null && typeof obj[methodName] === "function") return transform(obj, methodName);
    else return undefined;
}



//# sourceMappingURL=dropzone.mjs.map


/***/ },

/***/ "./node_modules/just-extend/index.esm.js"
/*!***********************************************!*\
  !*** ./node_modules/just-extend/index.esm.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ objectExtend)
/* harmony export */ });
var objectExtend = extend;

/*
  var obj = {a: 3, b: 5};
  extend(obj, {a: 4, c: 8}); // {a: 4, b: 5, c: 8}
  obj; // {a: 4, b: 5, c: 8}

  var obj = {a: 3, b: 5};
  extend({}, obj, {a: 4, c: 8}); // {a: 4, b: 5, c: 8}
  obj; // {a: 3, b: 5}

  var arr = [1, 2, 3];
  var obj = {a: 3, b: 5};
  extend(obj, {c: arr}); // {a: 3, b: 5, c: [1, 2, 3]}
  arr.push(4);
  obj; // {a: 3, b: 5, c: [1, 2, 3, 4]}

  var arr = [1, 2, 3];
  var obj = {a: 3, b: 5};
  extend(true, obj, {c: arr}); // {a: 3, b: 5, c: [1, 2, 3]}
  arr.push(4);
  obj; // {a: 3, b: 5, c: [1, 2, 3]}

  extend({a: 4, b: 5}); // {a: 4, b: 5}
  extend({a: 4, b: 5}, 3); {a: 4, b: 5}
  extend({a: 4, b: 5}, true); {a: 4, b: 5}
  extend('hello', {a: 4, b: 5}); // throws
  extend(3, {a: 4, b: 5}); // throws
*/

function extend(/* [deep], obj1, obj2, [objn] */) {
  var args = [].slice.call(arguments);
  var deep = false;
  if (typeof args[0] == 'boolean') {
    deep = args.shift();
  }
  var result = args[0];
  if (isUnextendable(result)) {
    throw new Error('extendee must be an object');
  }
  var extenders = args.slice(1);
  var len = extenders.length;
  for (var i = 0; i < len; i++) {
    var extender = extenders[i];
    for (var key in extender) {
      if (Object.prototype.hasOwnProperty.call(extender, key)) {
        var value = extender[key];
        if (deep && isCloneable(value)) {
          var base = Array.isArray(value) ? [] : {};
          result[key] = extend(
            true,
            Object.prototype.hasOwnProperty.call(result, key) && !isUnextendable(result[key])
              ? result[key]
              : base,
            value
          );
        } else {
          result[key] = value;
        }
      }
    }
  }
  return result;
}

function isCloneable(obj) {
  return Array.isArray(obj) || {}.toString.call(obj) == '[object Object]';
}

function isUnextendable(val) {
  return !val || (typeof val != 'object' && typeof val != 'function');
}




/***/ },

/***/ "./src/resources/css/transmorpher.scss"
/*!*********************************************!*\
  !*** ./src/resources/css/transmorpher.scss ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/resources/js/api.js"
/*!*********************************!*\
  !*** ./src/resources/js/api.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   abortUpload: () => (/* binding */ abortUpload),
/* harmony export */   completeUpload: () => (/* binding */ completeUpload),
/* harmony export */   deleteMedia: () => (/* binding */ deleteMedia),
/* harmony export */   getState: () => (/* binding */ getState),
/* harmony export */   getUploadUrl: () => (/* binding */ getUploadUrl),
/* harmony export */   getVersions: () => (/* binding */ getVersions),
/* harmony export */   reserveUploadSlot: () => (/* binding */ reserveUploadSlot),
/* harmony export */   setUploadingState: () => (/* binding */ setUploadingState),
/* harmony export */   setVersion: () => (/* binding */ setVersion),
/* harmony export */   storeUploadResponse: () => (/* binding */ storeUploadResponse)
/* harmony export */ });
/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state.js */ "./src/resources/js/state.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ "./src/resources/js/utils.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./routes */ "./src/resources/js/routes.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }



function withDefaultHeaders() {
  var _options$headers;
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return _objectSpread(_objectSpread({}, options), {}, {
    headers: _objectSpread({
      'Content-Type': 'application/json',
      'X-XSRF-TOKEN': (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.getCsrfToken)()
    }, (_options$headers = options.headers) !== null && _options$headers !== void 0 ? _options$headers : {})
  });
}
function request(_x) {
  return _request.apply(this, arguments);
}
function _request() {
  _request = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var method, url, _ref$options, options;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          method = _ref.method, url = _ref.url, _ref$options = _ref.options, options = _ref$options === void 0 ? {} : _ref$options;
          return _context.a(2, fetch(url, withDefaultHeaders(_objectSpread(_objectSpread({}, options), {}, {
            method: method
          }))));
      }
    }, _callee);
  }));
  return _request.apply(this, arguments);
}
function requestJson(_x2) {
  return _requestJson.apply(this, arguments);
}
function _requestJson() {
  _requestJson = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_ref2) {
    var method, url, _ref2$options, options, response;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          method = _ref2.method, url = _ref2.url, _ref2$options = _ref2.options, options = _ref2$options === void 0 ? {} : _ref2$options;
          _context2.n = 1;
          return request({
            method: method,
            url: url,
            options: options
          });
        case 1:
          response = _context2.v;
          return _context2.a(2, response.json());
      }
    }, _callee2);
  }));
  return _requestJson.apply(this, arguments);
}
function setUploadingState(_x3) {
  return _setUploadingState.apply(this, arguments);
}
function _setUploadingState() {
  _setUploadingState = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(_ref3) {
    var uploadToken, url;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          uploadToken = _ref3.uploadToken;
          url = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.uploads.setState.replace('{transmorpherUpload}', uploadToken);
          _context3.n = 1;
          return request({
            method: 'POST',
            url: url
          });
        case 1:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  return _setUploadingState.apply(this, arguments);
}
function getUploadUrl(_x4) {
  return _getUploadUrl.apply(this, arguments);
}
function _getUploadUrl() {
  _getUploadUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(_ref4) {
    var chunkIndex, uploadToken, done, chunkUploadUrl, chunkUploadUrlResponse;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          chunkIndex = _ref4.chunkIndex, uploadToken = _ref4.uploadToken, done = _ref4.done;
          chunkUploadUrl = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.uploads.url.replace('{transmorpherUpload}', uploadToken).replace('{chunkNumber}', chunkIndex);
          _context4.n = 1;
          return requestJson({
            method: 'GET',
            url: chunkUploadUrl
          });
        case 1:
          chunkUploadUrlResponse = _context4.v;
          if (!(chunkUploadUrlResponse.state === 'error')) {
            _context4.n = 2;
            break;
          }
          done(chunkUploadUrlResponse);
          return _context4.a(2, null);
        case 2:
          return _context4.a(2, chunkUploadUrlResponse.url);
      }
    }, _callee4);
  }));
  return _getUploadUrl.apply(this, arguments);
}
function completeUpload(_x5) {
  return _completeUpload.apply(this, arguments);
}
function _completeUpload() {
  _completeUpload = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(_ref5) {
    var uploadToken, completeUploadUrl;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          uploadToken = _ref5.uploadToken;
          completeUploadUrl = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.uploads.complete.replace('{transmorpherUpload}', uploadToken);
          return _context5.a(2, requestJson({
            method: 'POST',
            url: completeUploadUrl
          }));
      }
    }, _callee5);
  }));
  return _completeUpload.apply(this, arguments);
}
function abortUpload(_x6) {
  return _abortUpload.apply(this, arguments);
}
function _abortUpload() {
  _abortUpload = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(_ref6) {
    var uploadToken, abortUploadUrl;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          uploadToken = _ref6.uploadToken;
          abortUploadUrl = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.uploads.abort.replace('{transmorpherUpload}', uploadToken);
          _context6.n = 1;
          return request({
            method: 'DELETE',
            url: abortUploadUrl
          });
        case 1:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  return _abortUpload.apply(this, arguments);
}
function reserveUploadSlot(_x7) {
  return _reserveUploadSlot.apply(this, arguments);
}
function _reserveUploadSlot() {
  _reserveUploadSlot = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(_ref7) {
    var transmorpherIdentifier, filename, medium, url;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          transmorpherIdentifier = _ref7.transmorpherIdentifier, filename = _ref7.filename;
          medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          url = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.media.reserveUpload.replace('{transmorpherMedia}', medium.transmorpherMediaKey);
          return _context7.a(2, requestJson({
            method: 'POST',
            url: url,
            options: {
              body: JSON.stringify({
                filename: filename
              })
            }
          }));
      }
    }, _callee7);
  }));
  return _reserveUploadSlot.apply(this, arguments);
}
function getState(_x8) {
  return _getState.apply(this, arguments);
}
function _getState() {
  _getState = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(_ref8) {
    var transmorpherIdentifier, _ref8$uploadToken, uploadToken, medium, url;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          transmorpherIdentifier = _ref8.transmorpherIdentifier, _ref8$uploadToken = _ref8.uploadToken, uploadToken = _ref8$uploadToken === void 0 ? null : _ref8$uploadToken;
          medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          url = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.media.getState.replace('{transmorpherMedia}', medium.transmorpherMediaKey);
          return _context8.a(2, requestJson({
            method: 'POST',
            url: url,
            options: {
              body: JSON.stringify({
                upload_token: uploadToken
              })
            }
          }));
      }
    }, _callee8);
  }));
  return _getState.apply(this, arguments);
}
function storeUploadResponse(_x9) {
  return _storeUploadResponse.apply(this, arguments);
}
function _storeUploadResponse() {
  _storeUploadResponse = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(_ref9) {
    var uploadToken, response, httpCode, url;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          uploadToken = _ref9.uploadToken, response = _ref9.response, httpCode = _ref9.httpCode;
          url = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.uploads.handleResponse.replace('{transmorpherUpload}', uploadToken);
          return _context9.a(2, requestJson({
            method: 'POST',
            url: url,
            options: {
              body: JSON.stringify({
                response: response,
                http_code: httpCode
              })
            }
          }));
      }
    }, _callee9);
  }));
  return _storeUploadResponse.apply(this, arguments);
}
function getVersions(_x0) {
  return _getVersions.apply(this, arguments);
}
function _getVersions() {
  _getVersions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(_ref0) {
    var transmorpherIdentifier, medium, url;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          transmorpherIdentifier = _ref0.transmorpherIdentifier;
          medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          url = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.versions.get.replace('{transmorpherMedia}', medium.transmorpherMediaKey);
          return _context0.a(2, requestJson({
            method: 'GET',
            url: url
          }));
      }
    }, _callee0);
  }));
  return _getVersions.apply(this, arguments);
}
function setVersion(_x1) {
  return _setVersion.apply(this, arguments);
}
function _setVersion() {
  _setVersion = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(_ref1) {
    var transmorpherIdentifier, version, medium, url;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          transmorpherIdentifier = _ref1.transmorpherIdentifier, version = _ref1.version;
          medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          url = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.versions.set.replace('{transmorpherMedia}', medium.transmorpherMediaKey).replace('{version}', version.number);
          return _context1.a(2, requestJson({
            method: 'PATCH',
            url: url
          }));
      }
    }, _callee1);
  }));
  return _setVersion.apply(this, arguments);
}
function deleteMedia(_x10) {
  return _deleteMedia.apply(this, arguments);
}
function _deleteMedia() {
  _deleteMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(_ref10) {
    var transmorpherIdentifier, medium, url;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          transmorpherIdentifier = _ref10.transmorpherIdentifier;
          medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          url = _routes__WEBPACK_IMPORTED_MODULE_2__.routes.media["delete"].replace('{transmorpherMedia}', medium.transmorpherMediaKey);
          return _context10.a(2, requestJson({
            method: 'DELETE',
            url: url
          }));
      }
    }, _callee10);
  }));
  return _deleteMedia.apply(this, arguments);
}

/***/ },

/***/ "./src/resources/js/classes/UploadHandler/AbstractUploadHandler.js"
/*!*************************************************************************!*\
  !*** ./src/resources/js/classes/UploadHandler/AbstractUploadHandler.js ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AbstractUploadHandler)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var AbstractUploadHandler = /*#__PURE__*/function () {
  function AbstractUploadHandler() {
    _classCallCheck(this, AbstractUploadHandler);
    if ((this instanceof AbstractUploadHandler ? this.constructor : void 0) === AbstractUploadHandler) {
      throw new Error('UploadHandler is abstract and cannot be instantiated directly.');
    }
  }
  return _createClass(AbstractUploadHandler, [{
    key: "getDropzoneOptions",
    value: function getDropzoneOptions(_ref) {
      var transmorpherMedium = _ref.transmorpherMedium;
      throw new Error('getDropzoneOptions() must be implemented by subclass.');
    }
  }]);
}();


/***/ },

/***/ "./src/resources/js/classes/UploadHandler/DefaultUploadHandler.js"
/*!************************************************************************!*\
  !*** ./src/resources/js/classes/UploadHandler/DefaultUploadHandler.js ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ DefaultUploadHandler)
/* harmony export */ });
/* harmony import */ var _AbstractUploadHandler_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractUploadHandler.js */ "./src/resources/js/classes/UploadHandler/AbstractUploadHandler.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }

var DefaultUploadHandler = /*#__PURE__*/function (_AbstractUploadHandle) {
  function DefaultUploadHandler() {
    _classCallCheck(this, DefaultUploadHandler);
    return _callSuper(this, DefaultUploadHandler, arguments);
  }
  _inherits(DefaultUploadHandler, _AbstractUploadHandle);
  return _createClass(DefaultUploadHandler, [{
    key: "getDropzoneOptions",
    value: function getDropzoneOptions(_ref) {
      var transmorpherMedium = _ref.transmorpherMedium;
      return {
        binaryBody: false
      };
    }
  }]);
}(_AbstractUploadHandler_js__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ },

/***/ "./src/resources/js/classes/UploadHandler/S3MultiPartUploadHandler.js"
/*!****************************************************************************!*\
  !*** ./src/resources/js/classes/UploadHandler/S3MultiPartUploadHandler.js ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ S3MultiPartUploadHandler)
/* harmony export */ });
/* harmony import */ var _AbstractUploadHandler_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractUploadHandler.js */ "./src/resources/js/classes/UploadHandler/AbstractUploadHandler.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }

var S3MultiPartUploadHandler = /*#__PURE__*/function (_AbstractUploadHandle) {
  function S3MultiPartUploadHandler() {
    _classCallCheck(this, S3MultiPartUploadHandler);
    return _callSuper(this, S3MultiPartUploadHandler, arguments);
  }
  _inherits(S3MultiPartUploadHandler, _AbstractUploadHandle);
  return _createClass(S3MultiPartUploadHandler, [{
    key: "getDropzoneOptions",
    value: function getDropzoneOptions(_ref) {
      var transmorpherMedium = _ref.transmorpherMedium;
      var minChunkSize = 5 * 1024 * 1024;
      return {
        chunkSize: Math.max(minChunkSize, transmorpherMedium.chunkSize),
        binaryBody: true
      };
    }
  }]);
}(_AbstractUploadHandler_js__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ },

/***/ "./src/resources/js/classes/UploadHandlerFactory.js"
/*!**********************************************************!*\
  !*** ./src/resources/js/classes/UploadHandlerFactory.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ UploadHandlerFactory)
/* harmony export */ });
/* harmony import */ var _UploadHandler_DefaultUploadHandler_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./UploadHandler/DefaultUploadHandler.js */ "./src/resources/js/classes/UploadHandler/DefaultUploadHandler.js");
/* harmony import */ var _UploadHandler_S3MultiPartUploadHandler_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./UploadHandler/S3MultiPartUploadHandler.js */ "./src/resources/js/classes/UploadHandler/S3MultiPartUploadHandler.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }


var UploadHandlerFactory = /*#__PURE__*/function () {
  function UploadHandlerFactory() {
    _classCallCheck(this, UploadHandlerFactory);
  }
  return _createClass(UploadHandlerFactory, null, [{
    key: "create",
    value: function create(uploadHandler) {
      switch (uploadHandler) {
        case 's3-multi-part':
          return new _UploadHandler_S3MultiPartUploadHandler_js__WEBPACK_IMPORTED_MODULE_1__["default"]();
        default:
          return new _UploadHandler_DefaultUploadHandler_js__WEBPACK_IMPORTED_MODULE_0__["default"]();
      }
    }
  }]);
}();


/***/ },

/***/ "./src/resources/js/controller.js"
/*!****************************************!*\
  !*** ./src/resources/js/controller.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   closeUploadConfirmModal: () => (/* binding */ closeUploadConfirmModal),
/* harmony export */   openMoreInformationModal: () => (/* binding */ openMoreInformationModal),
/* harmony export */   openUploadConfirmModal: () => (/* binding */ openUploadConfirmModal),
/* harmony export */   setupComponent: () => (/* binding */ setupComponent),
/* harmony export */   startPolling: () => (/* binding */ startPolling)
/* harmony export */ });
/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state.js */ "./src/resources/js/state.js");
/* harmony import */ var _api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./api.js */ "./src/resources/js/api.js");
/* harmony import */ var _ui_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ui.js */ "./src/resources/js/ui.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ "./src/resources/js/utils.js");
/* harmony import */ var _dropzone_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./dropzone.js */ "./src/resources/js/dropzone.js");
/* harmony import */ var _versions_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./versions.js */ "./src/resources/js/versions.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }






function setupComponent(_ref) {
  var transmorpherIdentifier = _ref.transmorpherIdentifier;
  var medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
    transmorpherIdentifier: transmorpherIdentifier
  });
  (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.addConfirmEventListener)({
    button: document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .confirm-delete")),
    callback: function callback() {
      return deleteMedia({
        transmorpherIdentifier: transmorpherIdentifier
      });
    },
    transmorpherIdentifier: transmorpherIdentifier
  });

  // Start polling if the video is still processing or an upload is in process.
  if (medium.isProcessing || medium.isUploading) {
    startPolling({
      transmorpherIdentifier: transmorpherIdentifier,
      uploadToken: medium.latestUploadToken
    });
    (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.setAgeElement)({
      ageElement: document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .age")),
      dateTime: (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.getDateForDisplay)({
        date: new Date(medium.lastUpdated * 1000)
      })
    });
  }
  (0,_dropzone_js__WEBPACK_IMPORTED_MODULE_4__.createDropzone)({
    transmorpherIdentifier: transmorpherIdentifier
  });
}
function startPolling(_ref2) {
  var transmorpherIdentifier = _ref2.transmorpherIdentifier,
    uploadToken = _ref2.uploadToken;
  (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
    transmorpherIdentifier: transmorpherIdentifier
  });
  var expirationTime = new Date();
  expirationTime.setDate(expirationTime.getDate() + 1);
  var intervalId = setInterval(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var pollingInformation, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          if (!(new Date().getTime() > expirationTime.getTime())) {
            _context.n = 1;
            break;
          }
          (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          return _context.a(2);
        case 1:
          _context.n = 2;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.getState)({
            transmorpherIdentifier: transmorpherIdentifier,
            uploadToken: uploadToken
          });
        case 2:
          pollingInformation = _context.v;
          _t = pollingInformation.state;
          _context.n = _t === 'success' ? 3 : _t === 'error' ? 5 : _t === 'uploading' ? 6 : _t === 'processing' ? 7 : 8;
          break;
        case 3:
          (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: 'success'
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.resetAgeElement)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.updateMediaDisplay)({
            transmorpherIdentifier: transmorpherIdentifier,
            thumbnailUrl: pollingInformation.thumbnailUrl,
            fullsizeUrl: pollingInformation.fullsizeUrl
          });
          _context.n = 4;
          return (0,_versions_js__WEBPACK_IMPORTED_MODULE_5__.updateVersionInformation)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 4:
          return _context.a(3, 8);
        case 5:
          (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          if (uploadToken !== pollingInformation.latestUploadToken) {
            startPolling({
              transmorpherIdentifier: transmorpherIdentifier,
              uploadToken: pollingInformation.latestUploadToken
            });
          }
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: 'error',
            message: pollingInformation.clientMessage
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.resetAgeElement)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          return _context.a(3, 8);
        case 6:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: 'uploading',
            resetError: false
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.setAgeElement)({
            ageElement: document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .age")),
            dateTime: (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.getDateForDisplay)({
              date: new Date(pollingInformation.lastUpdated)
            })
          });
          return _context.a(3, 8);
        case 7:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: 'processing',
            resetError: false
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.setAgeElement)({
            ageElement: document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .age")),
            dateTime: (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.getDateForDisplay)({
              date: new Date(pollingInformation.lastUpdated)
            })
          });
          return _context.a(3, 8);
        case 8:
          return _context.a(2);
      }
    }, _callee);
  })), 5000);
  (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.setStatusPolling)({
    transmorpherIdentifier: transmorpherIdentifier,
    intervalId: intervalId
  });
}
function openMoreInformationModal(_ref4) {
  var transmorpherIdentifier = _ref4.transmorpherIdentifier;
  (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.openMoreInformationModalDisplay)({
    transmorpherIdentifier: transmorpherIdentifier
  });
  (0,_versions_js__WEBPACK_IMPORTED_MODULE_5__.updateVersionInformation)({
    transmorpherIdentifier: transmorpherIdentifier
  });
}
function deleteMedia(_x) {
  return _deleteMedia.apply(this, arguments);
}
function _deleteMedia() {
  _deleteMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(_ref5) {
    var transmorpherIdentifier, deleteResult;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          transmorpherIdentifier = _ref5.transmorpherIdentifier;
          _context3.n = 1;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.deleteMedia)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 1:
          deleteResult = _context3.v;
          if (!(deleteResult.state !== 'error')) {
            _context3.n = 3;
            break;
          }
          (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayModalState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: 'success'
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayCardBorderState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: 'processing'
          });
          _context3.n = 2;
          return (0,_versions_js__WEBPACK_IMPORTED_MODULE_5__.updateVersionInformation)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 2:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayPlaceholder)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          document.querySelector("#dz-".concat(transmorpherIdentifier)).closest('.card').querySelector('.badge').classList.add('d-hidden');
          document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .card-side .confirm-delete")).classList.add('d-hidden');
          return _context3.a(2);
        case 3:
          (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayModalState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: deleteResult.state,
            message: deleteResult.clientMessage
          });
        case 4:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  return _deleteMedia.apply(this, arguments);
}
function openUploadConfirmModal(_ref6) {
  var transmorpherIdentifier = _ref6.transmorpherIdentifier,
    uploadToken = _ref6.uploadToken,
    callback = _ref6.callback;
  var modal = document.querySelector("#modal-uc-".concat(transmorpherIdentifier));
  var dropzone = document.querySelector("#dz-".concat(transmorpherIdentifier)).dropzone;
  var progressBar = document.querySelector("#dz-".concat(transmorpherIdentifier, " .dz-preview ~ .dz-preview"));
  modal.classList.add('d-flex');

  // When a second file is added to Dropzone, a second progress bar is shown. We initially hide that second progress bar.
  (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.setProgressBarVisibility)({
    progressBarElement: progressBar,
    isVisible: false
  });
  modal.querySelector('.badge-error').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var _dropzone$files$;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          // At this point the user wants to overwrite the current upload. We show the progress bar again.
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.setProgressBarVisibility)({
            progressBarElement: progressBar,
            isVisible: true
          });
          document.querySelector("#modal-uc-".concat(transmorpherIdentifier)).classList.remove('d-flex');

          // If there is an upload in progress, remove it.
          if (((_dropzone$files$ = dropzone.files[0]) === null || _dropzone$files$ === void 0 ? void 0 : _dropzone$files$.status) === 'uploading') {
            // If a version was restored, show the default message.
            if (!dropzone.files[1]) {
              document.querySelector("#dz-".concat(transmorpherIdentifier, " .dz-default")).style.display = 'block';
            }
            dropzone.removeFile(dropzone.files[0]);
          } else if (dropzone.files[0]) {
            // If the file is not uploading, the overwrite button was clicked after finishing upload.
            document.querySelector("#dz-".concat(transmorpherIdentifier, " .dz-default")).style.display = 'none';
            (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.setProgressBarVisibility)({
              progressBarElement: progressBar,
              isVisible: true
            });
          }
          _context2.n = 1;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.abortUpload)({
            uploadToken: uploadToken
          });
        case 1:
          callback();
        case 2:
          return _context2.a(2);
      }
    }, _callee2);
  }));
}
function closeUploadConfirmModal(_x2) {
  return _closeUploadConfirmModal.apply(this, arguments);
}
function _closeUploadConfirmModal() {
  _closeUploadConfirmModal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(_ref8) {
    var transmorpherIdentifier, stateResponse;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          transmorpherIdentifier = _ref8.transmorpherIdentifier;
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.closeUploadConfirmModalDisplay)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          _context4.n = 1;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.getState)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 1:
          stateResponse = _context4.v;
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: stateResponse.state
          });
          startPolling({
            transmorpherIdentifier: transmorpherIdentifier,
            uploadToken: stateResponse.latestUploadToken
          });
        case 2:
          return _context4.a(2);
      }
    }, _callee4);
  }));
  return _closeUploadConfirmModal.apply(this, arguments);
}

/***/ },

/***/ "./src/resources/js/dropzone.js"
/*!**************************************!*\
  !*** ./src/resources/js/dropzone.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createDropzone: () => (/* binding */ createDropzone)
/* harmony export */ });
/* harmony import */ var dropzone__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! dropzone */ "./node_modules/dropzone/dist/dropzone.mjs");
/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./state.js */ "./src/resources/js/state.js");
/* harmony import */ var _api_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./api.js */ "./src/resources/js/api.js");
/* harmony import */ var _ui_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ui.js */ "./src/resources/js/ui.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils.js */ "./src/resources/js/utils.js");
/* harmony import */ var _controller_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./controller.js */ "./src/resources/js/controller.js");
/* harmony import */ var _versions_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./versions.js */ "./src/resources/js/versions.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }







function createDropzone(_ref) {
  var transmorpherIdentifier = _ref.transmorpherIdentifier;
  dropzone__WEBPACK_IMPORTED_MODULE_0__["default"].autoDiscover = false;
  var medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_1__.getMedium)({
    transmorpherIdentifier: transmorpherIdentifier
  });
  var timedOut = false;
  var dz = new dropzone__WEBPACK_IMPORTED_MODULE_0__["default"]("#dz-".concat(transmorpherIdentifier), _objectSpread(_objectSpread({
    url: 'placeholder',
    // URL is set dynamically for each chunk.
    method: 'PUT',
    acceptedFiles: medium.acceptedFileTypes,
    chunking: true,
    forceChunking: true,
    chunkSize: medium.chunkSize,
    maxFilesize: medium.maxFilesize,
    maxThumbnailFilesize: medium.maxThumbnailFilesize,
    // Timeout is in milliseconds.
    timeout: medium.chunkTimeoutSeconds * 1000,
    uploadMultiple: false,
    paramName: 'file',
    uploadToken: null,
    dictDefaultMessage: medium.translations.drop_files_to_upload,
    dictFileTooBig: medium.translations.max_file_size_exceeded,
    dictInvalidFileType: medium.translations.invalid_file_type,
    dictResponseError: 'The server did not respond with a valid message. This might be due to a network error, CORS issues or an empty body. Status code: {{statusCode}}.',
    createImageThumbnails: false
  }, _state_js__WEBPACK_IMPORTED_MODULE_1__.state.uploadHandler.getDropzoneOptions({
    transmorpherMedium: medium
  })), {}, {
    init: function init() {
      this.on('processing', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.n = 1;
              return (0,_api_js__WEBPACK_IMPORTED_MODULE_2__.setUploadingState)({
                uploadToken: this.options.uploadToken
              });
            case 1:
              (0,_ui_js__WEBPACK_IMPORTED_MODULE_3__.displayState)({
                transmorpherIdentifier: transmorpherIdentifier,
                stateName: 'uploading',
                resetError: false
              });
              (0,_controller_js__WEBPACK_IMPORTED_MODULE_5__.startPolling)({
                transmorpherIdentifier: transmorpherIdentifier,
                uploadToken: this.options.uploadToken
              });
            case 2:
              return _context.a(2);
          }
        }, _callee, this);
      })));
      this.on('sending', function (file, xhr, formData) {
        // Add identifier to request body.
        formData === null || formData === void 0 || formData.append('identifier', transmorpherIdentifier);
      });
    },
    thumbnail: function () {
      var _thumbnail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(file) {
        var dimensions, uploadingStateResponse, _t;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (!(!file.width || !file.height)) {
                _context2.n = 4;
                break;
              }
              _context2.p = 1;
              _context2.n = 2;
              return (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.getMediaDimensions)({
                file: file,
                mediaType: medium.mediaType,
                validationError: medium.translations.validation_error
              });
            case 2:
              dimensions = _context2.v;
              file.width = dimensions.width;
              file.height = dimensions.height;
              _context2.n = 4;
              break;
            case 3:
              _context2.p = 3;
              _t = _context2.v;
              file.done(_t);
              return _context2.a(2);
            case 4:
              if (!(medium.maxWidth && file.width > medium.maxWidth || medium.maxHeight && file.height > medium.maxHeight)) {
                _context2.n = 5;
                break;
              }
              file.done(medium.translations.max_dimensions_exceeded);
              return _context2.a(2);
            case 5:
              if (!(medium.minWidth && file.width < medium.minWidth || medium.minHeight && file.height < medium.minHeight)) {
                _context2.n = 6;
                break;
              }
              file.done(medium.translations.min_dimensions_subceeded);
              return _context2.a(2);
            case 6:
              if (!(medium.ratio && Math.abs(file.width / file.height - medium.ratio) > 0.0000000001)) {
                _context2.n = 7;
                break;
              }
              file.done(medium.translations.invalid_ratio);
              return _context2.a(2);
            case 7:
              _context2.n = 8;
              return (0,_api_js__WEBPACK_IMPORTED_MODULE_2__.getState)({
                transmorpherIdentifier: transmorpherIdentifier
              });
            case 8:
              uploadingStateResponse = _context2.v;
              if (!(uploadingStateResponse.state === 'uploading' || uploadingStateResponse.state === 'processing')) {
                _context2.n = 9;
                break;
              }
              (0,_controller_js__WEBPACK_IMPORTED_MODULE_5__.openUploadConfirmModal)({
                transmorpherIdentifier: transmorpherIdentifier,
                uploadToken: uploadingStateResponse.latestUploadToken,
                callback: function callback() {
                  return reserveUploadSlot({
                    transmorpherIdentifier: transmorpherIdentifier,
                    done: file.done
                  });
                }
              });
              return _context2.a(2);
            case 9:
              _context2.n = 10;
              return reserveUploadSlot({
                transmorpherIdentifier: transmorpherIdentifier,
                done: file.done
              });
            case 10:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 3]]);
      }));
      function thumbnail(_x) {
        return _thumbnail.apply(this, arguments);
      }
      return thumbnail;
    }(),
    accept: function accept(file, done) {
      file.done = done;

      // Hides the "Drop here" CTA when a file is dropped in, to only show the progress bar.
      this.element.querySelector('.dz-default').style.display = 'none';
      // Closes any previous error message when a new file is dropped in.
      (0,_ui_js__WEBPACK_IMPORTED_MODULE_3__.resetDropzoneErrorMessage)({
        transmorpherIdentifier: transmorpherIdentifier
      });
      this.emit('thumbnail', file);
    },
    canceled: function () {
      var _canceled = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(file) {
        var _file$xhr;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              _context3.n = 1;
              return (0,_api_js__WEBPACK_IMPORTED_MODULE_2__.storeUploadResponse)({
                uploadToken: this.options.uploadToken,
                response: {
                  state: 'error',
                  clientMessage: medium.translations.upload_canceled,
                  message: this.options.dictUploadCanceled
                },
                httpCode: (_file$xhr = file.xhr) === null || _file$xhr === void 0 ? void 0 : _file$xhr.status
              });
            case 1:
              return _context3.a(2);
          }
        }, _callee3, this);
      }));
      function canceled(_x2) {
        return _canceled.apply(this, arguments);
      }
      return canceled;
    }(),
    success: function () {
      var _success = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(file) {
        var completeUploadResponse;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              this.element.classList.add('is-completing-upload');
              _context4.n = 1;
              return (0,_api_js__WEBPACK_IMPORTED_MODULE_2__.completeUpload)({
                uploadToken: this.options.uploadToken
              });
            case 1:
              completeUploadResponse = _context4.v;
              _context4.n = 2;
              return handleUploadResponse({
                file: file,
                response: completeUploadResponse,
                transmorpherIdentifier: transmorpherIdentifier,
                uploadToken: this.options.uploadToken
              });
            case 2:
              this.element.querySelector('.dz-default').style.display = 'block';
              this.element.classList.remove('is-completing-upload');
            case 3:
              return _context4.a(2);
          }
        }, _callee4, this);
      }));
      function success(_x3) {
        return _success.apply(this, arguments);
      }
      return success;
    }(),
    error: function error(file, response) {
      handleUploadResponse({
        file: file,
        response: response,
        timedOut: timedOut,
        transmorpherIdentifier: transmorpherIdentifier,
        uploadToken: this.options.uploadToken
      });
    }
  }));
  var originalSubmitRequest = dz.submitRequest.bind(dz);

  // Overwrite Dropzone submitRequest to set a dynamic URL for each chunk.
  dz.submitRequest = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(xhr, formData, files) {
      var _file$upload, _chunk$dataBlock$chun, _chunk$dataBlock;
      var file, chunk, chunkIndex, chunkUploadUrl, originalTimeoutHandler;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            file = files === null || files === void 0 ? void 0 : files[0];
            chunk = file === null || file === void 0 || (_file$upload = file.upload) === null || _file$upload === void 0 || (_file$upload = _file$upload.chunks) === null || _file$upload === void 0 ? void 0 : _file$upload.find(function (candidateChunk) {
              return candidateChunk.xhr === xhr;
            });
            chunkIndex = ((_chunk$dataBlock$chun = chunk === null || chunk === void 0 || (_chunk$dataBlock = chunk.dataBlock) === null || _chunk$dataBlock === void 0 ? void 0 : _chunk$dataBlock.chunkIndex) !== null && _chunk$dataBlock$chun !== void 0 ? _chunk$dataBlock$chun : 0) + 1;
            _context5.n = 1;
            return (0,_api_js__WEBPACK_IMPORTED_MODULE_2__.getUploadUrl)({
              chunkIndex: chunkIndex,
              uploadToken: this.options.uploadToken,
              done: file === null || file === void 0 ? void 0 : file.done
            });
          case 1:
            chunkUploadUrl = _context5.v;
            if (chunkUploadUrl) {
              _context5.n = 2;
              break;
            }
            return _context5.a(2);
          case 2:
            xhr.open(this.options.method, chunkUploadUrl);
            xhr.setRequestHeader('Accept', 'application/json');
            timedOut = false;
            originalTimeoutHandler = xhr.ontimeout;
            xhr.ontimeout = function (event) {
              timedOut = true;
              originalTimeoutHandler.call(this, event);
            };
            return _context5.a(2, originalSubmitRequest(xhr, formData, files));
        }
      }, _callee5, this);
    }));
    return function (_x4, _x5, _x6) {
      return _ref3.apply(this, arguments);
    };
  }();
  return dz;
}
function reserveUploadSlot(_x7) {
  return _reserveUploadSlot.apply(this, arguments);
}
function _reserveUploadSlot() {
  _reserveUploadSlot = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(_ref4) {
    var transmorpherIdentifier, done, dropzone, getUploadTokenResult;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          transmorpherIdentifier = _ref4.transmorpherIdentifier, done = _ref4.done;
          dropzone = document.querySelector("#dz-".concat(transmorpherIdentifier)).dropzone;
          _context6.n = 1;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_2__.reserveUploadSlot)({
            transmorpherIdentifier: transmorpherIdentifier,
            filename: dropzone.files[0].name
          });
        case 1:
          getUploadTokenResult = _context6.v;
          if (!(getUploadTokenResult.state === 'error')) {
            _context6.n = 2;
            break;
          }
          done(getUploadTokenResult);
          return _context6.a(2);
        case 2:
          dropzone.options.uploadToken = getUploadTokenResult.upload_token;
          done();
        case 3:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  return _reserveUploadSlot.apply(this, arguments);
}
function handleUploadResponse(_x8) {
  return _handleUploadResponse.apply(this, arguments);
}
function _handleUploadResponse() {
  _handleUploadResponse = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(_ref5) {
    var file, response, _ref5$timedOut, timedOut, transmorpherIdentifier, uploadToken, uploadResult, _response$httpCode, _response, _file$xhr2, httpCode, dropzone;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          file = _ref5.file, response = _ref5.response, _ref5$timedOut = _ref5.timedOut, timedOut = _ref5$timedOut === void 0 ? false : _ref5$timedOut, transmorpherIdentifier = _ref5.transmorpherIdentifier, uploadToken = _ref5.uploadToken;
          (0,_state_js__WEBPACK_IMPORTED_MODULE_1__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          uploadResult = response;
          if (!uploadToken) {
            _context7.n = 2;
            break;
          }
          httpCode = (_response$httpCode = (_response = response) === null || _response === void 0 ? void 0 : _response.httpCode) !== null && _response$httpCode !== void 0 ? _response$httpCode : (_file$xhr2 = file.xhr) === null || _file$xhr2 === void 0 ? void 0 : _file$xhr2.status; // If we receive a string, the upload failed in Dropzone upload handling. E.g. S3 CORS error or timeouts.
          // The HTTP code for these cases may be 0, which would not abort ongoing uploads.
          if (typeof response === 'string') {
            httpCode = timedOut ? 408 : httpCode === 0 ? 500 : httpCode;
            response = {
              state: 'error',
              message: response
            };
          }
          _context7.n = 1;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_2__.storeUploadResponse)({
            uploadToken: uploadToken,
            response: response,
            httpCode: httpCode
          });
        case 1:
          uploadResult = _context7.v;
        case 2:
          _context7.n = 3;
          return displayUploadResult({
            uploadResult: uploadResult,
            transmorpherIdentifier: transmorpherIdentifier,
            uploadToken: uploadToken
          });
        case 3:
          // Remove the uploaded file to reset the state.
          dropzone = document.querySelector("#dz-".concat(transmorpherIdentifier)).dropzone;
          if (dropzone.files[0]) {
            dropzone.removeFile(dropzone.files[0]);
          }
        case 4:
          return _context7.a(2);
      }
    }, _callee7);
  }));
  return _handleUploadResponse.apply(this, arguments);
}
function displayUploadResult(_x9) {
  return _displayUploadResult.apply(this, arguments);
}
function _displayUploadResult() {
  _displayUploadResult = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(_ref6) {
    var uploadResult, transmorpherIdentifier, uploadToken, _uploadResult$clientM, _t2;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          uploadResult = _ref6.uploadResult, transmorpherIdentifier = _ref6.transmorpherIdentifier, uploadToken = _ref6.uploadToken;
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_3__.resetAgeElement)({
            transmorpherIdentifier: transmorpherIdentifier
          });

          // Check for undefined, which happens when dropzone directly rejects the file.
          if (!(uploadResult.state !== undefined && uploadResult.state !== 'error')) {
            _context8.n = 5;
            break;
          }
          document.querySelector("#dz-".concat(transmorpherIdentifier)).classList.remove('dz-started');
          document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .card-side .confirm-delete")).classList.remove('d-hidden');
          _context8.n = 1;
          return (0,_versions_js__WEBPACK_IMPORTED_MODULE_6__.updateVersionInformation)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 1:
          _t2 = (0,_state_js__WEBPACK_IMPORTED_MODULE_1__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          }).mediaType;
          _context8.n = _t2 === _state_js__WEBPACK_IMPORTED_MODULE_1__.MEDIA_TYPE.IMAGE ? 2 : _t2 === _state_js__WEBPACK_IMPORTED_MODULE_1__.MEDIA_TYPE.DOCUMENT ? 2 : _t2 === _state_js__WEBPACK_IMPORTED_MODULE_1__.MEDIA_TYPE.VIDEO ? 3 : 4;
          break;
        case 2:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_3__.updateThumbnail)({
            transmorpherIdentifier: transmorpherIdentifier,
            thumbnailUrl: uploadResult.thumbnailUrl,
            fullsizeUrl: uploadResult.fullsizeUrl
          });
          return _context8.a(3, 4);
        case 3:
          (0,_controller_js__WEBPACK_IMPORTED_MODULE_5__.startPolling)({
            transmorpherIdentifier: transmorpherIdentifier,
            uploadToken: uploadToken
          });
          return _context8.a(3, 4);
        case 4:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_3__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: uploadResult.state
          });
          _context8.n = 6;
          break;
        case 5:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_3__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: 'error',
            message: (_uploadResult$clientM = uploadResult.clientMessage) !== null && _uploadResult$clientM !== void 0 ? _uploadResult$clientM : uploadResult
          });

          // Start polling for updates when the upload was aborted due to another upload.
          if (uploadResult.httpCode === 404) {
            (0,_controller_js__WEBPACK_IMPORTED_MODULE_5__.startPolling)({
              transmorpherIdentifier: transmorpherIdentifier,
              uploadToken: uploadResult.latestUploadToken
            });
            (0,_ui_js__WEBPACK_IMPORTED_MODULE_3__.displayState)({
              transmorpherIdentifier: transmorpherIdentifier,
              stateName: 'uploading'
            });
          }
        case 6:
          document.querySelector("#dz-".concat(transmorpherIdentifier)).dropzone.options.uploadToken = null;
        case 7:
          return _context8.a(2);
      }
    }, _callee8);
  }));
  return _displayUploadResult.apply(this, arguments);
}

/***/ },

/***/ "./src/resources/js/routes.js"
/*!************************************!*\
  !*** ./src/resources/js/routes.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   registerRoutes: () => (/* binding */ registerRoutes),
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
var routes = {
  media: {
    "delete": '',
    getState: '',
    reserveUpload: ''
  },
  uploads: {
    abort: '',
    complete: '',
    handleResponse: '',
    setState: '',
    url: ''
  },
  versions: {
    get: '',
    getDerivative: '',
    getOriginal: '',
    set: ''
  }
};
function registerRoutes(_ref) {
  var newRoutes = _ref.routes;
  routes = newRoutes;
}

/***/ },

/***/ "./src/resources/js/state.js"
/*!***********************************!*\
  !*** ./src/resources/js/state.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MEDIA_TYPE: () => (/* binding */ MEDIA_TYPE),
/* harmony export */   clearStatusPolling: () => (/* binding */ clearStatusPolling),
/* harmony export */   getMedium: () => (/* binding */ getMedium),
/* harmony export */   registerMedium: () => (/* binding */ registerMedium),
/* harmony export */   setStatusPolling: () => (/* binding */ setStatusPolling),
/* harmony export */   setUploadHandler: () => (/* binding */ setUploadHandler),
/* harmony export */   state: () => (/* binding */ state)
/* harmony export */ });
/* harmony import */ var _classes_UploadHandlerFactory_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./classes/UploadHandlerFactory.js */ "./src/resources/js/classes/UploadHandlerFactory.js");

var MEDIA_TYPE = {
  IMAGE: 'image',
  DOCUMENT: 'document',
  VIDEO: 'video'
};
var state = {
  media: {},
  uploadHandler: null,
  statusPolling: {}
};
function setUploadHandler(_ref) {
  var uploadHandler = _ref.uploadHandler;
  state.uploadHandler = _classes_UploadHandlerFactory_js__WEBPACK_IMPORTED_MODULE_0__["default"].create(uploadHandler);
}
function registerMedium(_ref2) {
  var transmorpherIdentifier = _ref2.transmorpherIdentifier,
    medium = _ref2.medium;
  state.media[transmorpherIdentifier] = medium;
}
function getMedium(_ref3) {
  var transmorpherIdentifier = _ref3.transmorpherIdentifier;
  return state.media[transmorpherIdentifier];
}
function setStatusPolling(_ref4) {
  var transmorpherIdentifier = _ref4.transmorpherIdentifier,
    intervalId = _ref4.intervalId;
  state.statusPolling[transmorpherIdentifier] = intervalId;
}
function clearStatusPolling(_ref5) {
  var transmorpherIdentifier = _ref5.transmorpherIdentifier;
  clearInterval(state.statusPolling[transmorpherIdentifier]);
  delete state.statusPolling[transmorpherIdentifier];
}

/***/ },

/***/ "./src/resources/js/transmorpher.js"
/*!******************************************!*\
  !*** ./src/resources/js/transmorpher.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _controller_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./controller.js */ "./src/resources/js/controller.js");
/* harmony import */ var _ui_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ui.js */ "./src/resources/js/ui.js");
/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./state.js */ "./src/resources/js/state.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./routes */ "./src/resources/js/routes.js");




if (!window.transmorpherScriptLoaded) {
  window.transmorpherScriptLoaded = true;
  window.transmorpher = {
    setUploadHandler: _state_js__WEBPACK_IMPORTED_MODULE_2__.setUploadHandler,
    registerMedium: _state_js__WEBPACK_IMPORTED_MODULE_2__.registerMedium,
    registerRoutes: _routes__WEBPACK_IMPORTED_MODULE_3__.registerRoutes,
    setupComponent: _controller_js__WEBPACK_IMPORTED_MODULE_0__.setupComponent,
    openMoreInformationModal: _controller_js__WEBPACK_IMPORTED_MODULE_0__.openMoreInformationModal,
    closeMoreInformationModal: _ui_js__WEBPACK_IMPORTED_MODULE_1__.closeMoreInformationModal,
    closeUploadConfirmModal: _controller_js__WEBPACK_IMPORTED_MODULE_0__.closeUploadConfirmModal,
    closeErrorMessage: _ui_js__WEBPACK_IMPORTED_MODULE_1__.closeErrorMessage
  };
}

/***/ },

/***/ "./src/resources/js/ui.js"
/*!********************************!*\
  !*** ./src/resources/js/ui.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   closeErrorMessage: () => (/* binding */ closeErrorMessage),
/* harmony export */   closeMoreInformationModal: () => (/* binding */ closeMoreInformationModal),
/* harmony export */   closeUploadConfirmModalDisplay: () => (/* binding */ closeUploadConfirmModalDisplay),
/* harmony export */   displayCardBorderState: () => (/* binding */ displayCardBorderState),
/* harmony export */   displayDropzoneErrorMessage: () => (/* binding */ displayDropzoneErrorMessage),
/* harmony export */   displayDropzoneState: () => (/* binding */ displayDropzoneState),
/* harmony export */   displayModalState: () => (/* binding */ displayModalState),
/* harmony export */   displayPlaceholder: () => (/* binding */ displayPlaceholder),
/* harmony export */   displayState: () => (/* binding */ displayState),
/* harmony export */   displayStateInformation: () => (/* binding */ displayStateInformation),
/* harmony export */   getSrcSetString: () => (/* binding */ getSrcSetString),
/* harmony export */   openMoreInformationModalDisplay: () => (/* binding */ openMoreInformationModalDisplay),
/* harmony export */   resetAgeElement: () => (/* binding */ resetAgeElement),
/* harmony export */   resetDropzoneErrorMessage: () => (/* binding */ resetDropzoneErrorMessage),
/* harmony export */   resetModalErrorMessageDisplay: () => (/* binding */ resetModalErrorMessageDisplay),
/* harmony export */   setAgeElement: () => (/* binding */ setAgeElement),
/* harmony export */   setModalErrorMessage: () => (/* binding */ setModalErrorMessage),
/* harmony export */   setProgressBarVisibility: () => (/* binding */ setProgressBarVisibility),
/* harmony export */   updateMediaDisplay: () => (/* binding */ updateMediaDisplay),
/* harmony export */   updateThumbnail: () => (/* binding */ updateThumbnail),
/* harmony export */   updateVideoDisplay: () => (/* binding */ updateVideoDisplay)
/* harmony export */ });
/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state.js */ "./src/resources/js/state.js");

function setAgeElement(_ref) {
  var ageElement = _ref.ageElement,
    dateTime = _ref.dateTime;
  ageElement.textContent = dateTime;
  ageElement.closest('p').classList.remove('d-none');
}
function resetAgeElement(_ref2) {
  var _document$querySelect;
  var transmorpherIdentifier = _ref2.transmorpherIdentifier;
  (_document$querySelect = document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .age"))) === null || _document$querySelect === void 0 || (_document$querySelect = _document$querySelect.closest('p')) === null || _document$querySelect === void 0 || _document$querySelect.classList.add('d-none');
}
function displayState(_ref3) {
  var transmorpherIdentifier = _ref3.transmorpherIdentifier,
    stateName = _ref3.stateName,
    _ref3$message = _ref3.message,
    message = _ref3$message === void 0 ? null : _ref3$message,
    _ref3$resetError = _ref3.resetError,
    resetError = _ref3$resetError === void 0 ? true : _ref3$resetError;
  displayDropzoneState({
    transmorpherIdentifier: transmorpherIdentifier,
    stateName: stateName,
    message: message,
    resetError: resetError
  });
  displayModalState({
    transmorpherIdentifier: transmorpherIdentifier,
    stateName: stateName,
    message: message,
    resetError: resetError
  });
}
function displayDropzoneState(_ref4) {
  var transmorpherIdentifier = _ref4.transmorpherIdentifier,
    stateName = _ref4.stateName,
    _ref4$message = _ref4.message,
    message = _ref4$message === void 0 ? null : _ref4$message,
    _ref4$resetError = _ref4.resetError,
    resetError = _ref4$resetError === void 0 ? true : _ref4$resetError;
  var stateInfo = document.querySelector("#dz-".concat(transmorpherIdentifier)).closest('.card').querySelector('.badge');
  displayCardBorderState({
    transmorpherIdentifier: transmorpherIdentifier,
    stateName: stateName
  });
  displayStateInformation({
    stateInfoElement: stateInfo,
    stateName: stateName,
    transmorpherIdentifier: transmorpherIdentifier
  });
  if (message) {
    displayDropzoneErrorMessage({
      transmorpherIdentifier: transmorpherIdentifier,
      message: message
    });
    return;
  }
  if (resetError) {
    resetModalErrorMessageDisplay({
      transmorpherIdentifier: transmorpherIdentifier
    });
  }
}
function displayModalState(_ref5) {
  var transmorpherIdentifier = _ref5.transmorpherIdentifier,
    stateName = _ref5.stateName,
    _ref5$message = _ref5.message,
    message = _ref5$message === void 0 ? null : _ref5$message,
    _ref5$resetError = _ref5.resetError,
    resetError = _ref5$resetError === void 0 ? true : _ref5$resetError;
  displayStateInformation({
    stateInfoElement: document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .card-side .badge")),
    stateName: stateName,
    transmorpherIdentifier: transmorpherIdentifier
  });
  if (message) {
    setModalErrorMessage({
      transmorpherIdentifier: transmorpherIdentifier,
      message: message
    });
    return;
  }
  if (resetError) {
    resetModalErrorMessageDisplay({
      transmorpherIdentifier: transmorpherIdentifier
    });
  }
}
function displayStateInformation(_ref6) {
  var stateInfoElement = _ref6.stateInfoElement,
    stateName = _ref6.stateName,
    transmorpherIdentifier = _ref6.transmorpherIdentifier;
  stateInfoElement.className = '';
  stateInfoElement.classList.add('badge', "badge-".concat(stateName));
  stateInfoElement.querySelector('span:first-of-type').textContent = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
    transmorpherIdentifier: transmorpherIdentifier
  }).translations[stateName];
}
function displayCardBorderState(_ref7) {
  var transmorpherIdentifier = _ref7.transmorpherIdentifier,
    stateName = _ref7.stateName;
  var card = document.querySelector("#dz-".concat(transmorpherIdentifier)).closest('.card');
  card.className = '';
  card.classList.add('card', "border-".concat(stateName));
}
function displayDropzoneErrorMessage(_ref8) {
  var transmorpherIdentifier = _ref8.transmorpherIdentifier,
    message = _ref8.message;
  var form = document.querySelector("#dz-".concat(transmorpherIdentifier));
  var errorDisplay = form.querySelector('.error-display');
  errorDisplay.classList.remove('d-none');
  errorDisplay.querySelector('.error-message').textContent = message;
  form.querySelector('.dz-default').style.display = 'block';
}
function resetDropzoneErrorMessage(_ref9) {
  var transmorpherIdentifier = _ref9.transmorpherIdentifier;
  var form = document.querySelector("#dz-".concat(transmorpherIdentifier));
  var errorDisplay = form.querySelector('.error-display');
  errorDisplay.classList.add('d-none');
  errorDisplay.querySelector('.error-message').textContent = '';
  form.querySelector('.dz-default').style.display = 'none';
}
function setModalErrorMessage(_ref0) {
  var transmorpherIdentifier = _ref0.transmorpherIdentifier,
    message = _ref0.message;
  document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .error-message")).textContent = message;
}
function resetModalErrorMessageDisplay(_ref1) {
  var transmorpherIdentifier = _ref1.transmorpherIdentifier;
  document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .error-message")).textContent = '';
}
function updateMediaDisplay(_ref10) {
  var transmorpherIdentifier = _ref10.transmorpherIdentifier,
    thumbnailUrl = _ref10.thumbnailUrl,
    fullsizeUrl = _ref10.fullsizeUrl;
  switch ((0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
    transmorpherIdentifier: transmorpherIdentifier
  }).mediaType) {
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.IMAGE:
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.DOCUMENT:
      updateThumbnail({
        transmorpherIdentifier: transmorpherIdentifier,
        thumbnailUrl: thumbnailUrl,
        fullsizeUrl: fullsizeUrl
      });
      break;
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.VIDEO:
      updateVideoDisplay({
        transmorpherIdentifier: transmorpherIdentifier,
        thumbnailUrl: thumbnailUrl
      });
      break;
  }
}
function updateThumbnail(_ref11) {
  var transmorpherIdentifier = _ref11.transmorpherIdentifier,
    thumbnailUrl = _ref11.thumbnailUrl,
    fullsizeUrl = _ref11.fullsizeUrl;
  var imageElements = getPrimaryPreviewImages({
    transmorpherIdentifier: transmorpherIdentifier
  });
  imageElements.forEach(function (image) {
    image.src = thumbnailUrl;
    image.srcset = getSrcSetString({
      transmorpherIdentifier: transmorpherIdentifier,
      imageUrl: thumbnailUrl
    });
    var aTag = image.closest('.full-size-link');
    aTag.href = fullsizeUrl;
    aTag.classList.remove('disabled');

    // Show enlarge icon.
    image.nextElementSibling.classList.remove('d-hidden');
  });
}
function getPrimaryPreviewImages(_ref12) {
  var transmorpherIdentifier = _ref12.transmorpherIdentifier;
  return document.querySelectorAll(["#dz-".concat(transmorpherIdentifier, " .media-preview .dz-image > img:first-of-type"), "#modal-mi-".concat(transmorpherIdentifier, " .card-side .media-preview .dz-image > img:first-of-type")].join(', '));
}
function getSrcSetString(_ref13) {
  var transmorpherIdentifier = _ref13.transmorpherIdentifier,
    imageUrl = _ref13.imageUrl;
  var srcStrings = [];
  var transformations = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
    transmorpherIdentifier: transmorpherIdentifier
  }).transformations;
  Object.keys(transformations).forEach(function (key) {
    var modifiedUrl = imageUrl.replace(/(\/).-.+(\?)/i, "$1".concat(transformations[key], "$2"));
    srcStrings.push("".concat(modifiedUrl, " ").concat(key));
  });
  return srcStrings.join(', ');
}
function updateVideoDisplay(_ref14) {
  var transmorpherIdentifier = _ref14.transmorpherIdentifier,
    thumbnailUrl = _ref14.thumbnailUrl;
  var videoElements = document.querySelectorAll("#component-".concat(transmorpherIdentifier, " video.video-transmorpher"));
  videoElements.forEach(function (video) {
    video.src = thumbnailUrl;
    video.querySelector('a').href = thumbnailUrl;
    video.classList.remove('d-none');
  });

  // Hide placeholder images.
  document.querySelectorAll("#component-".concat(transmorpherIdentifier, " img.video-transmorpher")).forEach(function (placeholder) {
    return placeholder.classList.add('d-none');
  });
}
function displayPlaceholder(_ref15) {
  var transmorpherIdentifier = _ref15.transmorpherIdentifier;
  var imageElements;
  switch ((0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
    transmorpherIdentifier: transmorpherIdentifier
  }).mediaType) {
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.IMAGE:
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.DOCUMENT:
      imageElements = getPrimaryPreviewImages({
        transmorpherIdentifier: transmorpherIdentifier
      });
      imageElements.forEach(function (image) {
        var aTag = image.closest('.full-size-link');
        aTag.href = image.dataset.placeholderUrl;
        aTag.classList.add('disabled');

        // Hide enlarge icon.
        image.nextElementSibling.classList.add('d-hidden');
      });
      break;
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.VIDEO:
      imageElements = document.querySelectorAll("#component-".concat(transmorpherIdentifier, " img.video-transmorpher"));
      document.querySelectorAll("#component-".concat(transmorpherIdentifier, " video.video-transmorpher")).forEach(function (video) {
        return video.classList.add('d-none');
      });
      break;
  }
  imageElements.forEach(function (image) {
    image.src = image.dataset.placeholderUrl;
    image.srcset = '';
    image.classList.remove('d-none');
  });
  document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .latest-processed-version-age")).classList.add('d-none');
}
function closeMoreInformationModal(_ref16) {
  var transmorpherIdentifier = _ref16.transmorpherIdentifier;
  document.querySelector("#modal-mi-".concat(transmorpherIdentifier)).classList.remove('d-flex');
}
function openMoreInformationModalDisplay(_ref17) {
  var transmorpherIdentifier = _ref17.transmorpherIdentifier;
  document.querySelector("#modal-mi-".concat(transmorpherIdentifier)).classList.add('d-flex');
}
function closeUploadConfirmModalDisplay(_ref18) {
  var _document$querySelect2;
  var transmorpherIdentifier = _ref18.transmorpherIdentifier;
  document.querySelector("#modal-uc-".concat(transmorpherIdentifier)).classList.remove('d-flex');
  (_document$querySelect2 = document.querySelector("#dz-".concat(transmorpherIdentifier, " .dz-preview ~ .dz-preview"))) === null || _document$querySelect2 === void 0 || _document$querySelect2.remove();
  if (document.querySelector("#dz-".concat(transmorpherIdentifier, " .dz-preview:not(.dz-processing)"))) {
    document.querySelector("#dz-".concat(transmorpherIdentifier, " .dz-preview")).remove();
    document.querySelector("#dz-".concat(transmorpherIdentifier, " .dz-default")).style.display = 'block';
  }
}
function closeErrorMessage(_ref19) {
  var _document$querySelect3, _closeButton$closest$;
  var closeButton = _ref19.closeButton,
    transmorpherIdentifier = _ref19.transmorpherIdentifier;
  closeButton.closest('.error-display').classList.add('d-none');

  // Reset errors.
  resetModalErrorMessageDisplay({
    transmorpherIdentifier: transmorpherIdentifier
  });
  (_document$querySelect3 = document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .card-side .badge.badge-error"))) === null || _document$querySelect3 === void 0 || _document$querySelect3.classList.add('d-none');
  (_closeButton$closest$ = closeButton.closest('.card').querySelector('.badge.badge-error')) === null || _closeButton$closest$ === void 0 || _closeButton$closest$.classList.add('d-hidden');
  closeButton.closest('.card').classList.remove('border-error');
}
function setProgressBarVisibility(_ref20) {
  var progressBarElement = _ref20.progressBarElement,
    isVisible = _ref20.isVisible;
  if (!progressBarElement) {
    return;
  }
  if (isVisible) {
    progressBarElement.style.display = 'block';
    return;
  }
  progressBarElement.style.display = 'none';
}

/***/ },

/***/ "./src/resources/js/utils.js"
/*!***********************************!*\
  !*** ./src/resources/js/utils.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addConfirmEventListener: () => (/* binding */ addConfirmEventListener),
/* harmony export */   getCacheInvalidatorFromUrl: () => (/* binding */ getCacheInvalidatorFromUrl),
/* harmony export */   getCsrfToken: () => (/* binding */ getCsrfToken),
/* harmony export */   getDateForDisplay: () => (/* binding */ getDateForDisplay),
/* harmony export */   getMediaDimensions: () => (/* binding */ getMediaDimensions)
/* harmony export */ });
/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state.js */ "./src/resources/js/state.js");

function getCsrfToken() {
  var _document$cookie$spli;
  // Cookie is encoded in base64 and '=' will be URL encoded, therefore we need to decode it.
  return decodeURIComponent((_document$cookie$spli = document.cookie.split('; ').find(function (cookie) {
    return cookie.startsWith('XSRF-TOKEN=');
  })) === null || _document$cookie$spli === void 0 ? void 0 : _document$cookie$spli.split('=')[1]);
}
function addConfirmEventListener(_ref) {
  var button = _ref.button,
    callback = _ref.callback,
    transmorpherIdentifier = _ref.transmorpherIdentifier;
  var pressedOnce = false;
  var buttonText = button.textContent;
  var timeOut;
  button.addEventListener('pointerdown', function () {
    if (pressedOnce) {
      callback();
      button.querySelector('span').textContent = buttonText;
      pressedOnce = false;
      clearTimeout(timeOut);
      return;
    }
    button.querySelector('span').textContent = _state_js__WEBPACK_IMPORTED_MODULE_0__.state.media[transmorpherIdentifier].translations.press_again_to_confirm;
    pressedOnce = true;
    timeOut = setTimeout(function () {
      pressedOnce = false;
      button.querySelector('span').textContent = buttonText;
    }, 3000);
  });
}
function getDateForDisplay(_ref2) {
  var date = _ref2.date;
  if (isNaN(date)) {
    return '';
  }
  return date.toLocaleString();
}
function getMediaDimensions(_ref3) {
  var file = _ref3.file,
    mediaType = _ref3.mediaType,
    validationError = _ref3.validationError;
  switch (mediaType) {
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.IMAGE:
      return getImageDimensions({
        file: file,
        validationError: validationError
      });
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.DOCUMENT:
      return Promise.resolve({
        width: null,
        height: null
      });
    case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.VIDEO:
      return getVideoDimensions({
        file: file,
        validationError: validationError
      });
    default:
      return Promise.resolve({
        width: null,
        height: null
      });
  }
}
function getCacheInvalidatorFromUrl(_ref4) {
  var _versionParameter$mat;
  var url = _ref4.url;
  var versionParameter = new URL(url).searchParams.get('v');
  var cacheInvalidator = versionParameter === null || versionParameter === void 0 || (_versionParameter$mat = versionParameter.match(/^\d+_/)) === null || _versionParameter$mat === void 0 ? void 0 : _versionParameter$mat[0];
  return cacheInvalidator ? "?v=".concat(cacheInvalidator) : null;
}
function getImageDimensions(_ref5) {
  var file = _ref5.file,
    validationError = _ref5.validationError;
  return new Promise(function (resolve, reject) {
    var image = new Image();
    image.src = URL.createObjectURL(file);
    image.onload = function () {
      URL.revokeObjectURL(this.src);
      resolve({
        width: this.width,
        height: this.height
      });
    };
    image.onerror = function () {
      reject(validationError);
    };
  });
}
function getVideoDimensions(_ref6) {
  var file = _ref6.file,
    validationError = _ref6.validationError;
  return new Promise(function (resolve, reject) {
    var video = document.createElement('video');
    video.src = URL.createObjectURL(file);
    video.onloadedmetadata = function () {
      URL.revokeObjectURL(this.src);
      resolve({
        width: this.videoWidth,
        height: this.videoHeight
      });
    };
    video.onerror = function () {
      reject(validationError);
    };
  });
}

/***/ },

/***/ "./src/resources/js/versions.js"
/*!**************************************!*\
  !*** ./src/resources/js/versions.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   updateVersionInformation: () => (/* binding */ updateVersionInformation)
/* harmony export */ });
/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state.js */ "./src/resources/js/state.js");
/* harmony import */ var _api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./api.js */ "./src/resources/js/api.js");
/* harmony import */ var _ui_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ui.js */ "./src/resources/js/ui.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ "./src/resources/js/utils.js");
/* harmony import */ var _controller_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./controller.js */ "./src/resources/js/controller.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./routes */ "./src/resources/js/routes.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }






function updateVersionInformation(_x) {
  return _updateVersionInformation.apply(this, arguments);
}
function _updateVersionInformation() {
  _updateVersionInformation = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var transmorpherIdentifier, modal, versionList, defaultVersionEntry, versionInformation, stateResponse, medium, processedVersions, latestProcessedVersion, versionAge, latestProcessedVersionAgeElement, cacheInvalidatorPrefix, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          transmorpherIdentifier = _ref.transmorpherIdentifier;
          modal = document.querySelector("#modal-mi-".concat(transmorpherIdentifier)); // Don't update when the modal is closed or currently fetching.
          if (!(!modal.classList.contains('d-flex') || modal.dataset.fetching === 'true')) {
            _context.n = 1;
            break;
          }
          return _context.a(2);
        case 1:
          modal.dataset.fetching = 'true';
          versionList = modal.querySelector('.version-list > ul');
          defaultVersionEntry = versionList.querySelector('.version-entry').cloneNode(true); // Clear list while preserving one cloneable template entry.
          versionList.replaceChildren();
          versionList.append(defaultVersionEntry);
          _context.p = 2;
          _context.n = 3;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.getVersions)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 3:
          versionInformation = _context.v;
          if (versionInformation.versions) {
            _context.n = 4;
            break;
          }
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayPlaceholder)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .card-side .confirm-delete")).classList.add('d-hidden');
          return _context.a(2);
        case 4:
          document.querySelector("#modal-mi-".concat(transmorpherIdentifier, " .card-side .confirm-delete")).classList.remove('d-hidden');
          _context.n = 5;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.getState)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 5:
          stateResponse = _context.v;
          if (stateResponse.state === 'uploading' || stateResponse.state === 'processing') {
            (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayState)({
              transmorpherIdentifier: transmorpherIdentifier,
              stateName: stateResponse.state
            });
            (0,_controller_js__WEBPACK_IMPORTED_MODULE_4__.startPolling)({
              transmorpherIdentifier: transmorpherIdentifier,
              uploadToken: stateResponse.latestUploadToken
            });
          }
          medium = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          processedVersions = versionInformation.versions.filter(function (version) {
            return version.processed;
          }).sort(function (versionA, versionB) {
            return versionB.number - versionA.number;
          });
          latestProcessedVersion = processedVersions[0];
          _t = medium.mediaType;
          _context.n = _t === _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.IMAGE ? 6 : _t === _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.DOCUMENT ? 6 : _t === _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.VIDEO ? 7 : 8;
          break;
        case 6:
          versionAge = (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.getDateForDisplay)({
            date: new Date(latestProcessedVersion.createdAt)
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.updateThumbnail)({
            transmorpherIdentifier: transmorpherIdentifier,
            thumbnailUrl: versionInformation.thumbnailUrl,
            fullsizeUrl: versionInformation.fullsizeUrl
          });
          return _context.a(3, 8);
        case 7:
          if (latestProcessedVersion) {
            versionAge = (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.getDateForDisplay)({
              date: new Date(latestProcessedVersion.createdAt)
            });
            (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.updateVideoDisplay)({
              transmorpherIdentifier: transmorpherIdentifier,
              thumbnailUrl: versionInformation.thumbnailUrl
            });
          }
          return _context.a(3, 8);
        case 8:
          latestProcessedVersionAgeElement = modal.querySelector('.latest-processed-version-age');
          latestProcessedVersionAgeElement.textContent = versionAge;
          latestProcessedVersionAgeElement.classList.remove('d-none');
          cacheInvalidatorPrefix = (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.getCacheInvalidatorFromUrl)({
            url: versionInformation.thumbnailUrl
          });
          processedVersions.forEach(function (version) {
            // Don't show the currently processed version, as it is shown on the left as the main version.
            if (version.number === latestProcessedVersion.number) {
              return;
            }
            var versionEntry = defaultVersionEntry.cloneNode(true);
            var versionAgeElement = versionEntry.querySelector('.version-age');
            var fullCacheInvalidator = "".concat(cacheInvalidatorPrefix).concat(version.hash);
            switch (medium.mediaType) {
              case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.IMAGE:
              case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.DOCUMENT:
                {
                  var transformations = medium.transformations;
                  var fullSizeLink = versionEntry.querySelector('a.full-size-link');
                  var enlargeIcon = versionEntry.querySelector('.enlarge-icon');
                  fullSizeLink.href = _routes__WEBPACK_IMPORTED_MODULE_5__.routes.versions.getDerivative.replace('{transmorpherMedia}', medium.transmorpherMediaKey).replace('{version}', version.number).replace('{transformations?}', '') + fullCacheInvalidator;
                  fullSizeLink.classList.remove('disabled');
                  enlargeIcon.classList.remove('d-hidden');
                  versionEntry.querySelector('.dz-image img:first-of-type').src = _routes__WEBPACK_IMPORTED_MODULE_5__.routes.versions.getDerivative.replace('{transmorpherMedia}', medium.transmorpherMediaKey).replace('{version}', version.number).replace('{transformations?}', transformations['150w']) + fullCacheInvalidator;
                  versionEntry.querySelector('.dz-image img:first-of-type').srcset = "".concat(_routes__WEBPACK_IMPORTED_MODULE_5__.routes.versions.getDerivative.replace('{transmorpherMedia}', medium.transmorpherMediaKey).replace('{version}', version.number).replace('{transformations?}', transformations['150w'])).concat(fullCacheInvalidator, " 150w");
                  break;
                }
              case _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.VIDEO:
                // Don't show video for now, will use thumbnails later.
                versionEntry.querySelector('.media-preview').remove();
                break;
            }
            (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.addConfirmEventListener)({
              button: versionEntry.querySelector('button'),
              callback: function callback() {
                return setVersionForMedia({
                  transmorpherIdentifier: transmorpherIdentifier,
                  version: version
                });
              },
              transmorpherIdentifier: transmorpherIdentifier
            });
            versionAgeElement.textContent = (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.getDateForDisplay)({
              date: new Date(version.createdAt)
            });
            versionList.append(versionEntry);
            versionEntry.classList.remove('d-none');
          });
        case 9:
          _context.p = 9;
          modal.dataset.fetching = 'false';
          return _context.f(9);
        case 10:
          return _context.a(2);
      }
    }, _callee, null, [[2,, 9, 10]]);
  }));
  return _updateVersionInformation.apply(this, arguments);
}
function setVersionForMedia(_x2) {
  return _setVersionForMedia.apply(this, arguments);
}
function _setVersionForMedia() {
  _setVersionForMedia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_ref2) {
    var transmorpherIdentifier, version, uploadingStateResponse;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          transmorpherIdentifier = _ref2.transmorpherIdentifier, version = _ref2.version;
          _context2.n = 1;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.getState)({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 1:
          uploadingStateResponse = _context2.v;
          if (!(uploadingStateResponse.state === 'uploading' || uploadingStateResponse.state === 'processing')) {
            _context2.n = 2;
            break;
          }
          (0,_controller_js__WEBPACK_IMPORTED_MODULE_4__.openUploadConfirmModal)({
            transmorpherIdentifier: transmorpherIdentifier,
            uploadToken: uploadingStateResponse.latestUploadToken,
            callback: function callback() {
              return makeSetVersionCall({
                transmorpherIdentifier: transmorpherIdentifier,
                version: version
              });
            }
          });
          return _context2.a(2);
        case 2:
          _context2.n = 3;
          return makeSetVersionCall({
            transmorpherIdentifier: transmorpherIdentifier,
            version: version
          });
        case 3:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  return _setVersionForMedia.apply(this, arguments);
}
function makeSetVersionCall(_x3) {
  return _makeSetVersionCall.apply(this, arguments);
}
function _makeSetVersionCall() {
  _makeSetVersionCall = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(_ref3) {
    var transmorpherIdentifier, version, setVersionResult, _t2;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          transmorpherIdentifier = _ref3.transmorpherIdentifier, version = _ref3.version;
          _context3.n = 1;
          return (0,_api_js__WEBPACK_IMPORTED_MODULE_1__.setVersion)({
            transmorpherIdentifier: transmorpherIdentifier,
            version: version
          });
        case 1:
          setVersionResult = _context3.v;
          if (!(setVersionResult.state !== 'error')) {
            _context3.n = 6;
            break;
          }
          (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          _context3.n = 2;
          return updateVersionInformation({
            transmorpherIdentifier: transmorpherIdentifier
          });
        case 2:
          _t2 = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getMedium)({
            transmorpherIdentifier: transmorpherIdentifier
          }).mediaType;
          _context3.n = _t2 === _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.IMAGE ? 3 : _t2 === _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.DOCUMENT ? 3 : _t2 === _state_js__WEBPACK_IMPORTED_MODULE_0__.MEDIA_TYPE.VIDEO ? 4 : 5;
          break;
        case 3:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.updateMediaDisplay)({
            transmorpherIdentifier: transmorpherIdentifier,
            thumbnailUrl: setVersionResult.thumbnailUrl,
            fullsizeUrl: setVersionResult.fullsizeUrl
          });
          return _context3.a(3, 5);
        case 4:
          (0,_controller_js__WEBPACK_IMPORTED_MODULE_4__.startPolling)({
            transmorpherIdentifier: transmorpherIdentifier,
            uploadToken: setVersionResult.upload_token
          });
          return _context3.a(3, 5);
        case 5:
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: setVersionResult.state
          });
          return _context3.a(2);
        case 6:
          (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.clearStatusPolling)({
            transmorpherIdentifier: transmorpherIdentifier
          });
          (0,_ui_js__WEBPACK_IMPORTED_MODULE_2__.displayModalState)({
            transmorpherIdentifier: transmorpherIdentifier,
            stateName: setVersionResult.state,
            message: setVersionResult.clientMessage
          });
        case 7:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  return _makeSetVersionCall.apply(this, arguments);
}

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"/transmorpher": 0,
/******/ 			"transmorpher": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunklaravel_transmorpher_client"] = self["webpackChunklaravel_transmorpher_client"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	__webpack_require__.O(undefined, ["transmorpher"], () => (__webpack_require__("./src/resources/js/transmorpher.js")))
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["transmorpher"], () => (__webpack_require__("./src/resources/css/transmorpher.scss")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;