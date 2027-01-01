k=$1; cd "$(dirname "$0")"; python3 audio.py $k && ffmpeg -y -loglevel error -i $k.v.mp4 -i $k.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart ${OUT:-/home/user/tiktok}/$k.mp4
ffmpeg -y -loglevel error -i ${OUT:-/home/user/tiktok}/$k.mp4 -vf "fps=1.5,scale=216:-1,tile=9x3" -frames:v 1 $k.png
