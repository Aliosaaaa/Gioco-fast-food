# unisce video, audio e (per il primo) la vecchia versione
cd "$(dirname "$0")"; i=$1; o=$2
A="-f s16le -ar 48000 -ac 2 -i f$i.pcm"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 f$i.v.mp4)
AF="atrim=0:$D,loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st=$(echo "$D-0.5"|bc):d=0.5,aresample=48000"
V="-c:v libx264 -preset slow -crf 21 -maxrate 14M -bufsize 28M -profile:v high -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -r 30"
if [ $i = 1 ];then ffmpeg -v error -y -i f1.v.mp4 -ss 1 -i old.v.mp4 $A -filter_complex "[1:v]setpts=PTS-STARTPTS,trim=0:2.35[o];[0:v][o]overlay=enable='lt(t,2.35)':eof_action=pass[v];[2:a]$AF[a]" -map "[v]" -map "[a]" $V $o
else ffmpeg -v error -y -i f$i.v.mp4 $A -filter_complex "[1:a]$AF[a]" -map 0:v -map "[a]" $V $o;fi
