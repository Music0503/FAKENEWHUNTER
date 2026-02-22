# generate_smooth_videos.ps1

$brain_dir = "C:\Users\ratth\.gemini\antigravity\brain\9135b5f7-5402-41cb-91a1-57e9436a37ab"
$game_dir = "C:\Users\ratth\Downloads\GameFNH"
$ffmpeg = "$game_dir\ffmpeg.exe"

Function MakeVideo($inFile, $outFile, $zoompanExpr) {
    Write-Host "Generating smooth $outFile..."
    
    # Trick for smooth zoompan: upscale input massively first, then zoompan to 1080p, 60fps
    $vf = "scale=4096:4096,$zoompanExpr"
    
    # Encode with libx264 at 60fps and 2.5 Mbps
    & $ffmpeg -y -loop 1 -framerate 60 -i $inFile -f lavfi -i "anoisesrc=c=pink:r=44100:a=0.1" -vf $vf -t 10 -pix_fmt yuv420p -b:v 2.5M -c:v libx264 -c:a aac -shortest "$game_dir\videos\$outFile" 2>&1
}

# For all animations, d=600 because 10s at 60fps = 600 frames
# Scene 1: Hero - Slow dramatic zoom in
MakeVideo "$brain_dir\scene1_hero_1771775189888.png" "scene1.mp4" "zoompan=z='min(zoom+0.0005,1.5)':d=600:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=60"

# Scene 2: Intro - Pan from left to right slowly (simulating looking around)
MakeVideo "$brain_dir\scene2_intro_1771775288797.png" "scene2.mp4" "zoompan=z='1.2':d=600:x='(iw-iw/1.2)*(in/600)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=60"

# Scene 3: Health - Slow zoom out (analyzing)
MakeVideo "$brain_dir\scene3_health_1771775347447.png" "scene3.mp4" "zoompan=z='max(1.2-(in*0.0005),1.0)':d=600:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=60"

# Scene 4: Flood - Pan from top to bottom (looking at water)
MakeVideo "$brain_dir\scene4_flood_1771775572810.png" "scene4.mp4" "zoompan=z='1.2':d=600:x='iw/2-(iw/zoom/2)':y='(ih-ih/1.2)*(in/600)':s=1920x1080:fps=60"

# Scene 5: Scam - Fast push-in at the start (alert)
MakeVideo "$brain_dir\scene5_scam_1771775707346.png" "scene5.mp4" "zoompan=z='min(1.0+(in*0.0015),1.15)':d=600:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=60"

# Scene 6: Summary - Slow pan from right to left (relaxing)
MakeVideo "$brain_dir\scene6_summary_1771775745383.png" "scene6.mp4" "zoompan=z='1.15':d=600:x='(iw-iw/1.15)*(1-(in/600))':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=60"

# Scene 7: Ending (Scolding) - Menacing zoom in
MakeVideo "$brain_dir\scene1_hero_1771775189888.png" "scene7.mp4" "zoompan=z='min(zoom+0.001,1.5)':d=600:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=60"

Write-Host "All videos generated smoothly!"
