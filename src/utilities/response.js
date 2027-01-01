"use strict";

import { Buffer } from "buffer";

import { END, DATA, CLOSE, ERROR } from "../constants";

function setStatus(response, statusCode) {
  Object.assign(response, {
    statusCode
  });
}

function setHeader(response, name, value) {
  response.setHeader(name, value);
}

function contentFromResponse(response, callback) {
  let content = Buffer.from([]);  ///

  response.on(DATA, (data) => {
    if (content !== null) {
      content = Buffer.concat([ content, data ]); ///
    }
  });

  response.on(ERROR, () => {
    if (content !== null) {
      content = null;

      callback(content);
    }
  });

  response.on(CLOSE, () => {
    if (content !== null) {
      content = null;

      callback(content);
    }
  });

  response.on(END, () => {
    if (content !== null) {
      callback(content);

      content = null;
    }
  });
}

export default {
  setStatus,
  setHeader,
  contentFromResponse
};
