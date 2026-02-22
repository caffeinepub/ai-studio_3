import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  public type MediaType = {
    #photo;
    #logo;
    #youtubeThumbnail;
  };

  public type ImageGenerationRequest = {
    prompt : Text;
    imageSize : ImageSize;
    imgType : MediaType;
  };

  public type ImageSize = {
    width : Nat;
    height : Nat;
  };

  public type ImageGenerationResponse = {
    id : Text;
    blob : Storage.ExternalBlob;
    name : Text;
    size : ImageSize;
    mediaType : MediaType;
  };

  public query ({ caller }) func getMediaTypePresetSize(mediaType : MediaType) : async ImageSize {
    switch (mediaType) {
      case (#photo) { { width = 512; height = 512 } };
      case (#logo) { { width = 256; height = 256 } };
      case (#youtubeThumbnail) { { width = 1280; height = 720 } };
    };
  };
};
