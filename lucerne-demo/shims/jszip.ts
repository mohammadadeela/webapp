class JSZipFolder {
  file(_name: string, _content: unknown) {
    return this;
  }
}

export default class JSZip extends JSZipFolder {
  folder(_name: string) {
    return new JSZipFolder();
  }

  async generateAsync(_options: { type: string }) {
    return new Blob(["Lucerne demo export"], { type: "application/zip" });
  }
}
