interface MediaPlayer{
    play(): void;
    pause(): void;
    stop(): void;
}

class MusicPlay implements MediaPlayer{
    play(){
        console.log(`Music is playing...`);
    };
    pause(){
        console.log(`Music is paused...`);
    }
    stop(){
        console.log(`Music is stopped...`);
    }
}

const media1 = new MusicPlay();
// media1.play();


abstract class MediaPlayer{
   abstract play(): void;
   abstract Pause(): void;
   abstract stop(): void;

}

class MusiPlay extends MediaPlayer{
    play(){
        console.log(`The Music is Playing...`);
    }

    pause(){
        console.log(`The Music is Paused...`);
    }
    stop(){
        
            console.log(`The Music is Stopped...`);
        
    }
}

const media = new MusiPlay();
play(media);