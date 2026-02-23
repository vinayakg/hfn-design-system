declare module 'imagesloaded' {
  interface ImagesLoaded {
    on(
      event: 'progress' | 'always' | 'done' | 'fail',
      listener: () => void
    ): ImagesLoaded;
  }

  function imagesLoaded(
    elem: Element | NodeListOf<Element> | string,
    options?: object,
    callback?: () => void
  ): ImagesLoaded;

  export default imagesLoaded;
}
