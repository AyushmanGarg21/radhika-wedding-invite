/**
 * Background wedding song player backed by /audio/song.mp3.
 */
class WeddingSongPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.audio) {
      this.audio = new Audio("/audio/song.mp3");
      this.audio.loop = true;
      this.audio.preload = "auto";
      this.audio.volume = 0.65;
    }
    return this.audio;
  }

  public preload(): void {
    this.ensureAudio();
  }

  public async play(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;
    try {
      await audio.play();
      this.playing = true;
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public pause(): void {
    if (this.audio) {
      this.audio.pause();
    }
    this.playing = false;
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const weddingAudio = new WeddingSongPlayer();
