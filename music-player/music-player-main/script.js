// Wait for the page to fully load before running any code
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in (by Prashant)
    // Grabs the login status from sessionStorage (a temporary storage in the browser)
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    // Gets the "Please login" message div
    const authCheck = document.getElementById('auth-check');
    // Gets the main music player container
    const mainContainer = document.getElementById('main-container');
    
    // 🔒 If not logged in, show the login prompt and hide the player
    if (!isLoggedIn) {
        authCheck.style.display = 'flex'; // Shows "Please login" message
        mainContainer.style.display = 'none'; // Hides music player
    } else {
        // ✅ If logged in, hide the login prompt and show the player
        authCheck.style.display = 'none';
        mainContainer.style.display = 'grid'; // Uses grid layout for sidebar, main, playlist
    }

    // Grab all HTML elements we’ll control (by Prashant)
    // Connects JavaScript to the HTML parts like buttons and displays
    const audio = document.getElementById('audio-player'); // The invisible audio player
    const playBtn = document.getElementById('play'); // Play/pause button
    const prevBtn = document.getElementById('prev'); // Previous song button
    const nextBtn = document.getElementById('next'); // Next song button
    const favoriteBtn = document.getElementById('favorite'); // Heart button for favorites
    const poster = document.getElementById('poster'); // Song cover image
    const songTitle = document.getElementById('song-title'); // Song title display
    const songArtist = document.getElementById('song-artist'); // Artist name display
    const currentTimeEl = document.getElementById('current-time'); // Current song time
    const durationEl = document.getElementById('duration'); // Total song time
    const progress = document.getElementById('progress'); // Progress bar fill
    const progressContainer = document.querySelector('.progress-bar'); // Progress bar container
    const lyrics = document.getElementById('lyrics'); // Lyrics display area
    const playlist = document.getElementById('playlist'); // Playlist list
    const favoritesList = document.getElementById('favorites-list'); // Favorites list
    const logoutBtn = document.getElementById('logout-btn'); // Logout button

    // 🎵 Song library (by Aaska)
    // A list of songs with their details (title, artist, file, image, lyrics)
    const songs = [
        {
            title: "Ocean Eyes",
            artist: "Billie Eilish",
            file: "songs/ocean_eyes.mp3",
            poster: "posters/ocean.jpg",
            lyrics: [
                { time: 12, text: "I've been watching you for some time" },
                { time: 19, text: "Can't stop staring at those ocean eyes" },
                { time: 26, text: "Burning cities and napalm skies" },
                { time: 33, text: "Fifteen flares inside those ocean eyes" },
                { time: 40, text: "Your ocean eyes" },
                { time: 44, text: "No fair" },
                { time: 46, text: "You really know how to make me cry" },
                { time: 52, text: "When you give me those ocean eyes" },
                { time: 59, text: "I'm scared" },
                { time: 61, text: "I've never fallen from quite this high" },
                { time: 68, text: "Falling into your ocean eyes" },
                { time: 75, text: "Those ocean eyes" },
                { time: 82, text: "I've been walking through a world gone blind" },
                { time: 89, text: "Can't stop thinking of your diamond mind" },
                { time: 96, text: "Careful creature made friends with time" },
                { time: 103, text: "He left her lonely with a diamond mind" },
                { time: 110, text: "And those ocean eyes" },
                { time: 116, text: "No fair" },
                { time: 118, text: "You really know how to make me cry" },
                { time: 124, text: "When you give me those ocean eyes" },
                { time: 131, text: "I'm scared" },
                { time: 133, text: "I've never fallen from quite this high" },
                { time: 140, text: "Falling into your ocean eyes" },
                { time: 147, text: "Those ocean eyes" },
                { time: 154, text: "No fair" },
                { time: 156, text: "You really know how to make me cry" },
                { time: 162, text: "When you give me those ocean eyes" },
                { time: 169, text: "I'm scared" },
                { time: 171, text: "I've never fallen from quite this high" },
                { time: 178, text: "Falling into your ocean eyes" },
                { time: 185, text: "Those ocean eyes" }
            ]
        },
        {
            title: "Bad Guy",
            artist: "Billie Eilish",
            file: "songs/bad_guy.mp3",
            poster: "posters/bad_guy.jpg",
            lyrics: [
                { time: 13, text: "White shirt now red, my bloody nose" },
                { time: 17, text: "Sleepin', you're on your tippy toes" },
                { time: 21, text: "Creepin' around like no one knows" },
                { time: 25, text: "Think you're so criminal" },
                { time: 29, text: "Bruises on both my knees for you" },
                { time: 33, text: "Don't say thank you or please" },
                { time: 37, text: "I do what I want when I'm wanting to" },
                { time: 41, text: "My soul? So cynical" },
                { time: 45, text: "So you're a tough guy" },
                { time: 47, text: "Like it really rough guy" },
                { time: 49, text: "Just can't get enough guy" },
                { time: 51, text: "Chest always so puffed guy" },
                { time: 53, text: "I'm that bad type" },
                { time: 55, text: "Make your mama sad type" },
                { time: 57, text: "Make your girlfriend mad tight" },
                { time: 59, text: "Might seduce your dad type" },
                { time: 61, text: "I'm the bad guy, duh" },
                { time: 66, text: "[Instrumental drop]" },
                { time: 72, text: "I'm the bad guy" },
                { time: 76, text: "I like it when you take control" },
                { time: 80, text: "Even if you know that you don't" },
                { time: 84, text: "Own me, I'll let you play the role" },
                { time: 88, text: "I'll be your animal" },
                { time: 92, text: "My mommy likes to sing along with me" },
                { time: 96, text: "But she won't sing this song" },
                { time: 99, text: "If she reads all the lyrics" },
                { time: 101, text: "She'll pity the men I know" },
                { time: 105, text: "So you're a tough guy" },
                { time: 107, text: "Like it really rough guy" },
                { time: 109, text: "Just can't get enough guy" },
                { time: 111, text: "Chest always so puffed guy" },
                { time: 113, text: "I'm that bad type" },
                { time: 115, text: "Make your mama sad type" },
                { time: 117, text: "Make your girlfriend mad tight" },
                { time: 119, text: "Might seduce your dad type" },
                { time: 121, text: "I'm the bad guy, duh" },
                { time: 126, text: "[Instrumental drop]" },
                { time: 132, text: "I'm the bad guy, duh" },
                { time: 138, text: "I'm only good at bein' bad" },
                { time: 144, text: "Bad" },
                { time: 147, text: "I like when you get mad" },
                { time: 150, text: "I guess I'm pretty glad that you're alone" },
                { time: 155, text: "You said she's scared of me?" },
                { time: 158, text: "I mean, I don't see what she sees" },
                { time: 162, text: "But maybe it's 'cause I'm wearing your cologne" },
                { time: 167, text: "I'm a bad guy" },
                { time: 172, text: "I'm a bad guy" },
                { time: 177, text: "Bad guy, bad guy" },
                { time: 182, text: "I'm a bad" }
            ]
        },
        {
            title: "Blinding Lights",
            artist: "The Weeknd",
            file: "songs/blinding_lights.mp3",
            poster: "posters/blinding_lights.jpg",
            lyrics: [
                { time: 27, text: "I've been tryna call" },
                { time: 31, text: "I've been on my own for long enough" },
                { time: 35, text: "Maybe you can show me how to love, maybe" },
                { time: 40, text: "I'm going through withdrawals" },
                { time: 44, text: "You don't even have to do too much" },
                { time: 48, text: "You can turn me on with just a touch, baby" },
                { time: 52, text: "I look around and" },
                { time: 56, text: "Sin City's cold and empty" },
                { time: 59, text: "No one's around to judge me" },
                { time: 63, text: "I can't see clearly when you're gone" },
                { time: 66, text: "I said, ooh, I'm blinded by the lights" },
                { time: 71, text: "No, I can't sleep until I feel your touch" },
                { time: 78, text: "I said, ooh, I'm drowning in the night" },
                { time: 83, text: "Oh, when I'm like this, you're the one I trust" },
                { time: 89, text: "Hey, hey, hey" },
                { time: 94, text: "I'm running out of time" },
                { time: 98, text: "'Cause I can see the sun light up the sky" },
                { time: 102, text: "So I hit the road in overdrive, baby, oh" },
                { time: 109, text: "The city's cold and empty" },
                { time: 113, text: "No one's around to judge me" },
                { time: 116, text: "I can't see clearly when you're gone" },
                { time: 120, text: "I said, ooh, I'm blinded by the lights" },
                { time: 124, text: "No, I can't sleep until I feel your touch" },
                { time: 131, text: "I said, ooh, I'm drowning in the night" },
                { time: 136, text: "Oh, when I'm like this, you're the one I trust" },
                { time: 143, text: "I'm just walking by to let you know (by to let you know)" },
                { time: 147, text: "I can never say it on the phone (say it on the phone)" },
                { time: 151, text: "Will never let you go this time (ooh)" },
                { time: 155, text: "I said, ooh, I'm blinded by the lights" },
                { time: 159, text: "No, I can't sleep until I feel your touch" },
                { time: 166, text: "(Hey, hey, hey)" },
                { time: 170, text: "I said, ooh, I'm blinded by the lights" },
                { time: 174, text: "No, I can't sleep until I feel your touch" }
            ]
        },
        {
            title: "Save Your Tears",
            artist: "The Weeknd",
            file: "songs/save_your_tears.mp3",
            poster: "posters/save_your_tears.jpg",
            lyrics: [
                { time: 9, text: "I saw you dancing in a crowded room" },
                { time: 13, text: "You look so happy when I'm not with you" },
                { time: 17, text: "But then you saw me, caught you by surprise" },
                { time: 21, text: "A single teardrop falling from your eye" },
                { time: 25, text: "I don't know why I run away" },
                { time: 32, text: "I'll make you cry when I run away" },
                { time: 40, text: "You could've asked me why I broke your heart" },
                { time: 44, text: "You could've told me that you fell apart" },
                { time: 48, text: "But you walked past me like I wasn't there" },
                { time: 52, text: "And just pretended like you didn't care" },
                { time: 56, text: "I don't know why I run away" },
                { time: 63, text: "I'll make you cry when I run away" },
                { time: 71, text: "Take me back 'cause I wanna stay" },
                { time: 75, text: "Save your tears for another" },
                { time: 79, text: "Save your tears for another day" },
                { time: 83, text: "Save your tears for another day" },
                { time: 91, text: "So" },
                { time: 93, text: "I made you think that I would always stay" },
                { time: 97, text: "I said some things that I should never say" },
                { time: 101, text: "Yeah, I broke your heart like someone did to mine" },
                { time: 105, text: "And now you won't love me for a second time" },
                { time: 109, text: "I don't know why I run away, oh, girl" },
                { time: 116, text: "I'll make you cry when I run away" },
                { time: 124, text: "Girl, take me back 'cause I wanna stay" },
                { time: 128, text: "Save your tears for another" },
                { time: 132, text: "I realize that I'm much too late" },
                { time: 136, text: "And you deserve someone better" },
                { time: 140, text: "Save your tears for another day (ooh yeah)" },
                { time: 144, text: "Save your tears for another day (yeah)" },
                { time: 152, text: "I don't know why I run away" },
                { time: 156, text: "I'll make you cry when I run away" },
                { time: 163, text: "Save your tears for another day" },
                { time: 168, text: "Ooh girl, I said save your tears for another day" },
                { time: 176, text: "Save your tears for another day" },
                { time: 180, text: "Save your tears for another day" }
            ]
        },
        {
            title: "Don't Start Now",
            artist: "Dua Lipa",
            file: "songs/dont_start_now.mp3",
            poster: "posters/dont_start_now.jpg",
            lyrics: [
                { time: 4, text: "If you don't wanna see me" },
                { time: 11, text: "Did a full 180, crazy" },
                { time: 14, text: "Thinking 'bout the way I was" },
                { time: 17, text: "Did the heartbreak change me? Maybe" },
                { time: 20, text: "But look at where I ended up" },
                { time: 23, text: "I'm all good already" },
                { time: 25, text: "So moved on, it's scary" },
                { time: 28, text: "I'm not where you left me at all, so" },
                { time: 32, text: "If you don't wanna see me dancing with somebody" },
                { time: 37, text: "If you wanna believe that anything could stop me" },
                { time: 42, text: "Don't show up, don't come out" },
                { time: 46, text: "Don't start caring about me now" },
                { time: 50, text: "Walk away, you know how" },
                { time: 54, text: "Don't start caring about me now" },
                { time: 59, text: "Aren't you the guy who tried to" },
                { time: 62, text: "Hurt me with the word 'goodbye'?" },
                { time: 66, text: "Though it took some time to survive you" },
                { time: 70, text: "I'm better on the other side" },
                { time: 73, text: "I'm all good already" },
                { time: 75, text: "So moved on, it's scary" },
                { time: 78, text: "I'm not where you left me at all, so" },
                { time: 82, text: "If you don't wanna see me dancing with somebody" },
                { time: 87, text: "If you wanna believe that anything could stop me" },
                { time: 92, text: "Don't show up, don't come out" },
                { time: 96, text: "Don't start caring about me now" },
                { time: 100, text: "Walk away, you know how" },
                { time: 104, text: "Don't start caring about me now (‘bout me now, ‘bout me)" },
                { time: 109, text: "Oh, oh" },
                { time: 111, text: "Don't come out, out, out" },
                { time: 114, text: "Don't show up, up, up" },
                { time: 117, text: "Don't start now (oh)" },
                { time: 120, text: "Oh, oh" },
                { time: 122, text: "Don't come out, out" },
                { time: 124, text: "I'm not where you left me at all, so" },
                { time: 128, text: "If you don't wanna see me dancing with somebody" },
                { time: 133, text: "If you wanna believe that anything could stop me" },
                { time: 138, text: "Don't show up (don't show up), don't come out (don't come out)" },
                { time: 142, text: "Don't start caring about me now (‘bout me now)" },
                { time: 146, text: "Walk away (walk away), you know how (you know how)" },
                { time: 150, text: "Don't start caring about me now (so)" },
                { time: 154, text: "Oh, oh" },
                { time: 156, text: "Don't come out, out, out" },
                { time: 159, text: "Don't show up, up, up" },
                { time: 162, text: "Walk away, walk away (so)" },
                { time: 166, text: "Oh, oh" },
                { time: 168, text: "Don't come out, out, out" },
                { time: 171, text: "Don't show up, up, up" },
                { time: 174, text: "Walk away, walk away, oh" }
            ]
        },
        {
            title: "Levitating",
            artist: "Dua Lipa",
            file: "songs/levitating.mp3",
            poster: "posters/levitating.jpg",
            lyrics: [
                { time: 3, text: "If you wanna run away with me, I know a galaxy" },
                { time: 7, text: "And I can take you for a ride" },
                { time: 10, text: "I had a premonition that we fell into a rhythm" },
                { time: 14, text: "Where the music don't stop for life" },
                { time: 18, text: "Glitter in the sky, glitter in my eyes" },
                { time: 20, text: "Shining just the way I like" },
                { time: 22, text: "If you're feeling like you need a little bit of company" },
                { time: 26, text: "You met me at the perfect time" },
                { time: 29, text: "You want me, I want you, baby" },
                { time: 32, text: "My sugarboo, I'm levitating" },
                { time: 35, text: "The Milky Way, we're renegading" },
                { time: 38, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 41, text: "I got you, moonlight, you're my starlight" },
                { time: 45, text: "I need you all night, come on, dance with me" },
                { time: 49, text: "I'm levitating" },
                { time: 52, text: "You, moonlight, you're my starlight" },
                { time: 56, text: "I need you all night, come on, dance with me" },
                { time: 60, text: "I'm levitating" },
                { time: 64, text: "I believe that you're for me, I feel it in our energy" },
                { time: 68, text: "I see us written in the stars" },
                { time: 71, text: "We can go wherever, so let's do it now or never" },
                { time: 75, text: "Baby, nothing's ever, ever too far" },
                { time: 78, text: "Glitter in the sky, glitter in our eyes" },
                { time: 80, text: "Shining just the way we are" },
                { time: 83, text: "I feel like we're forever, every time we get together" },
                { time: 87, text: "But whatever, let's get lost on Mars" },
                { time: 90, text: "You want me, I want you, baby" },
                { time: 93, text: "My sugarboo, I'm levitating" },
                { time: 96, text: "The Milky Way, we're renegading" },
                { time: 99, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 102, text: "I got you, moonlight, you're my starlight" },
                { time: 106, text: "I need you all night, come on, dance with me" },
                { time: 110, text: "I'm levitating" },
                { time: 113, text: "You, moonlight, you're my starlight" },
                { time: 117, text: "I need you all night, come on, dance with me" },
                { time: 121, text: "I'm levitating" },
                { time: 125, text: "You can fly away with me tonight" },
                { time: 127, text: "You can fly away with me tonight" },
                { time: 130, text: "Baby, let me take you for a ride" },
                { time: 133, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 135, text: "I'm levitating" },
                { time: 137, text: "You can fly away with me tonight" },
                { time: 140, text: "You can fly away with me tonight" },
                { time: 143, text: "Baby, let me take you for a ride" },
                { time: 146, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 148, text: "My love is like a rocket, watch it blast off" },
                { time: 152, text: "And I'm feeling so electric, dance my ass off" },
                { time: 156, text: "And even if I wanted to, I can't stop" },
                { time: 159, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 162, text: "My love is like a rocket, watch it blast off" },
                { time: 166, text: "And I'm feeling so electric, dance my ass off" },
                { time: 170, text: "And even if I wanted to, I can't stop" },
                { time: 173, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 176, text: "You want me, I want you, baby" },
                { time: 179, text: "My sugarboo, I'm levitating" },
                { time: 182, text: "The Milky Way, we're renegading" },
                { time: 185, text: "I got you..." },
                { time: 187, text: "Moonlight, you're my starlight" },
                { time: 191, text: "I need you all night, come on, dance with me" },
                { time: 195, text: "I'm levitating" },
                { time: 198, text: "You, moonlight, you're my starlight" },
                { time: 202, text: "I need you all night, come on, dance with me" },
                { time: 206, text: "I'm levitating" },
                { time: 209, text: "You can fly away with me tonight" },
                { time: 212, text: "You can fly away with me tonight" },
                { time: 215, text: "Baby, let me take you for a ride" },
                { time: 218, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 221, text: "I'm levitating" },
                { time: 223, text: "You can fly away with me tonight" },
                { time: 226, text: "You can fly away with me tonight" },
                { time: 229, text: "Baby, let me take you for a ride" },
                { time: 232, text: "Yeah, yeah, yeah, yeah, yeah" },
                { time: 235, text: "I'm levitating" }
            ]
        },
        {
            title: "Watermelon Sugar",
            artist: "Harry Styles",
            file: "songs/watermelon_sugar.mp3",
            poster: "posters/watermelon_sugar.jpg",
            lyrics: [
                { time: 10, text: "Tastes like strawberries on a summer evening" },
                { time: 14, text: "And it sounds just like a song" },
                { time: 18, text: "I want more berries and that summer feeling" },
                { time: 22, text: "It's so wonderful and warm" },
                { time: 26, text: "Breathe me in, breathe me out" },
                { time: 28, text: "I don't know if I could ever go without" },
                { time: 31, text: "I'm just thinking out loud" },
                { time: 34, text: "I don't know if I could ever go without" },
                { time: 36, text: "Watermelon sugar high" },
                { time: 39, text: "Watermelon sugar high" },
                { time: 42, text: "Watermelon sugar high" },
                { time: 45, text: "Watermelon sugar high" },
                { time: 48, text: "Strawberries on a summer evening" },
                { time: 52, text: "Baby, you're the end of June" },
                { time: 55, text: "I want your belly and that summer feeling" },
                { time: 59, text: "Getting washed away in you" }
            ]
        },
        {
            title: "Adore You",
            artist: "Harry Styles",
            file: "songs/adore_you.mp3",
            poster: "posters/adore_you.jpg",
            lyrics: [
                { time: 1, text: "Walk in your rainbow paradise" },
                { time: 5, text: "Strawberry lipstick state of mind" },
                { time: 9, text: "I get so lost inside your eyes" },
                { time: 13, text: "Would you believe it?" },
                { time: 17, text: "You don't have to say you love me" },
                { time: 21, text: "You don't have to say nothing" },
                { time: 25, text: "You don't have to say you're mine" },
                { time: 29, text: "Honey, I'd walk through fire for you" },
                { time: 33, text: "Just let me adore you" },
                { time: 37, text: "Oh, honey, I'd walk through fire for you" },
                { time: 41, text: "Just let me adore you" },
                { time: 45, text: "Like it's the only thing I'll ever do" },
                { time: 50, text: "Like it's the only thing I'll ever do" },
                { time: 55, text: "Your wonder under summer skies" },
                { time: 59, text: "Brown skin and lemon over ice" },
                { time: 63, text: "Would you believe it?" },
                { time: 67, text: "You don't have to say you love me" },
                { time: 71, text: "I just wanna tell you somethin'" },
                { time: 75, text: "Lately, you've been on my mind" },
                { time: 79, text: "Honey, I'd walk through fire for you" },
                { time: 83, text: "Just let me adore you" },
                { time: 87, text: "Oh, honey, I'd walk through fire for you" },
                { time: 91, text: "Just let me adore you" },
                { time: 95, text: "Like it's the only thing I'll ever do" },
                { time: 100, text: "Like it's the only thing I'll ever do" }
            ]
        },
        {
            title: "Savage Love",
            artist: "Jason Derulo",
            file: "songs/savage_love.mp3",
            poster: "posters/savage_love.jpg",
            lyrics: [
                { time: 15, text: "If I woke up without ya, I don't know what I would do" },
                { time: 19, text: "Thought I could be single forever 'til I met you" },
                { time: 23, text: "Usually don't be fallin', fallin' fast" },
                { time: 27, text: "You got a way of keepin' me comin' back to back" },
                { time: 31, text: "I just found out the only reason that you lovin' me" },
                { time: 35, text: "Was to get back at your ex-lover, but before you leave" },
                { time: 39, text: "Usually I would never, would never even care" },
                { time: 43, text: "Baby, I know she creepin', I feel it in the air" },
                { time: 47, text: "Every night and every day" },
                { time: 51, text: "I try to make you stay" },
                { time: 55, text: "But your" },
                { time: 56, text: "Savage love" },
                { time: 59, text: "Did somebody, did somebody break your heart?" },
                { time: 63, text: "Lookin' like an angel, but your savage love" },
                { time: 67, text: "When you kiss me, I know you don't give two fuhs" },
                { time: 71, text: "But I still want that" },
                { time: 73, text: "Your savage love" },
                { time: 77, text: "Your savage love-love-love" },
                { time: 81, text: "Your savage love-love-love" },
                { time: 85, text: "You could use me" },
                { time: 87, text: "'Cause I still want that" }
            ]
        },
        {
            title: "Positions",
            artist: "Ariana Grande",
            file: "songs/positions.mp3",
            poster: "posters/positions.jpg",
            lyrics: [
                { time: 15, text: "Heaven sent you to me" },
                { time: 19, text: "I'm just hopin' I don't repeat history" },
                { time: 23, text: "Boy, I'm tryna meet your mama on a Sunday" },
                { time: 27, text: "Then make a lotta love on a Monday" },
                { time: 31, text: "Never need no, no one else, babe" },
                { time: 35, text: "'Cause I'll be" },
                { time: 37, text: "Switchin' the positions for you" },
                { time: 41, text: "Cookin' in the kitchen and I'm in the bedroom" },
                { time: 45, text: "I'm in the Olympics, way I'm jumpin' through hoops" },
                { time: 49, text: "Know my love infinite, nothin' I wouldn't do" },
                { time: 53, text: "That I won't do, switchin' for you" },
                { time: 57, text: "Perfect, perfect, you're too good to be true" },
                { time: 61, text: "But I get tired of runnin', fuck it" },
                { time: 65, text: "Now I'm runnin' with you" },
                { time: 69, text: "Said, boy, I'm tryna meet your mama on a Sunday" },
                { time: 73, text: "Then make a lotta love on a Monday" },
                { time: 77, text: "Never need no, no one else, babe" },
                { time: 81, text: "'Cause I'll be" },
                { time: 83, text: "Switchin' the positions for you" }
            ]
        },
        {
            title: "34+35",
            artist: "Ariana Grande",
            file: "songs/34+35.mp3",
            poster: "posters/34+35.jpg",
            lyrics: [
                { time: 2, text: "You might think I'm crazy" },
                { time: 6, text: "The way I've been craving" },
                { time: 10, text: "If I put it quite plainly" },
                { time: 14, text: "Just gimme them babies" },
                { time: 18, text: "So what you doing tonight?" },
                { time: 22, text: "Better say, 'Doing you right'" },
                { time: 26, text: "Watching movies, but we ain't seen a thing tonight" },
                { time: 30, text: "I don't wanna keep you up" },
                { time: 34, text: "But show me, can you keep it up?" },
                { time: 38, text: "'Cause then I'll have to keep you up" },
                { time: 42, text: "So maybe I'ma keep you up, boy" },
                { time: 46, text: "I've been drinking coffee" },
                { time: 50, text: "And I've been eating healthy" },
                { time: 54, text: "You know I keep it squeaky" },
                { time: 58, text: "Saving up my energy" },
                { time: 62, text: "Can you stay up all night?" },
                { time: 66, text: "Fuck me 'til the daylight" },
                { time: 70, text: "Thirty-four, thirty-five" },
                { time: 74, text: "Can you stay up all night?" },
                { time: 78, text: "Fuck me 'til the daylight" },
                { time: 82, text: "Thirty-four, thirty-five" }
            ]
        },
        {
            title: "Stay",
            artist: "The Kid LAROI, Justin Bieber",
            file: "songs/stay.mp3",
            poster: "posters/stay.jpg",
            lyrics: [
                { time: 30, text: "I do the same thing I told you that I never would" },
                { time: 34, text: "I told you I'd change, even when I knew I never could" },
                { time: 38, text: "Know that I can't find nobody else as good as you" },
                { time: 42, text: "I need you to stay, need you to stay, hey" },
                { time: 46, text: "I get drunk, wake up, I'm wasted still" },
                { time: 50, text: "I realize the time that I wasted here" },
                { time: 54, text: "I feel like you can't feel the way I feel" },
                { time: 58, text: "Oh, I'll be fucked up if you can't be right here" },
                { time: 62, text: "Oh, oh-oh" },
                { time: 64, text: "Oh, oh-oh" },
                { time: 66, text: "Oh, oh-oh" },
                { time: 68, text: "Oh, I'll be fucked up if you can't be right here" },
                { time: 72, text: "I do the same thing I told you that I never would" },
                { time: 76, text: "I told you I'd change, even when I knew I never could" },
                { time: 80, text: "Know that I can't find nobody else as good as you" },
                { time: 84, text: "I need you to stay, need you to stay, hey" }
            ]
        }
    ];

    // Set up core variables (by Prashant)
    // Keeps track of which song is playing, if it’s playing, and favorite songs
    let currentSongIndex = 0; // Tracks the current song (0 = first song)
    let isPlaying = false; // True if a song is playing, false if paused
    let favorites = JSON.parse(localStorage.getItem('favorites')) || []; // Loads favorite song indices from localStorage (stays saved)

    // Load a song into the player (by Prashant)
    // Sets up the audio, image, title, and artist for the selected song
    function loadSong(index) {
        const song = songs[index]; // Gets the song from the songs list
        audio.src = song.file; // Sets the audio player to the song’s MP3 file
        poster.src = song.poster; // Sets the album art image
        songTitle.textContent = song.title; // Updates song title on screen
        songArtist.textContent = song.artist; // Updates artist name on screen

        // 🎨 Highlight the current song in the playlist
        document.querySelectorAll('#playlist li').forEach((item, idx) => {
            if (idx === index) {
                item.classList.add('active'); // Marks current song as active (highlighted)
            } else {
                item.classList.remove('active'); // Removes highlight from other songs
            }
        });

        // ❤️ Check if the song is a favorite and update the heart icon
        updateFavoriteButton();

        // 📜 Show "Loading lyrics..." while lyrics load
        lyrics.innerHTML = '<p class="no-lyrics">Loading lyrics...</p>';

        // 🔄 Reload the audio to get its duration
        audio.load();

        // ⏱️ Reset the progress bar to start
        progress.style.width = '0%';
        currentTimeEl.textContent = '0:00';
    }

    // Play or pause the song (by Prashant)
    // Toggles between playing and pausing the current song
    function playPause() {
        if (isPlaying) {
            audio.pause(); // Pauses the song
            playBtn.innerHTML = '<i class="fas fa-play"></i>'; // Changes button to play icon
        } else {
            audio.play(); // Plays the song
            playBtn.innerHTML = '<i class="fas fa-pause"></i>'; // Changes button to pause icon
        }
        isPlaying = !isPlaying; // Flips the playing state (true to false or vice versa)
    }

    // Play the next song (by Prashant)
    // Moves to the next song in the playlist
    function playNextSong() {
        currentSongIndex = (currentSongIndex + 1) % songs.length; // Moves to next song, loops to start if at end
        loadSong(currentSongIndex); // Loads the new song
        if (isPlaying) {
            audio.play(); // Plays it if music was already playing
        }
    }

    // Play the previous song (by Prashant)
    // Moves to the previous song in the playlist
    function playPrevSong() {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length; // Moves to previous song, loops to end if at start
        loadSong(currentSongIndex); // Loads the new song
        if (isPlaying) {
            audio.play(); // Plays it if music was already playing
        }
    }

    // Update the progress bar and time (by Prashant)
    // Shows how far the song has played
    function updateProgress(e) {
        const { duration, currentTime } = e.target; // Gets song’s total time and current time
        const progressPercent = (currentTime / duration) * 100; // Calculates progress as a percentage
        progress.style.width = `${progressPercent}%`; // Updates progress bar width

        // ⏱️ Update current time and total duration displays
        const currentMinutes = Math.floor(currentTime / 60); // Minutes played
        const currentSeconds = Math.floor(currentTime % 60); // Seconds played
        const durationMinutes = Math.floor(duration / 60); // Total minutes
        const durationSeconds = Math.floor(duration % 60); // Total seconds

        // Format times like 2:05
        currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' : ''}${currentSeconds}`;
        durationEl.textContent = `${durationMinutes}:${durationSeconds < 10 ? '0' : ''}${durationSeconds}`;

        // 📜 Update lyrics to match the song’s current time
        updateLyrics(currentTime);
    }

    // Jump to a specific part of the song (by Prashant)
    // Lets users click the progress bar to skip to a time
    function setProgress(e) {
        const width = this.clientWidth; // Width of the progress bar
        const clickX = e.offsetX; // Where the user clicked
        const duration = audio.duration; // Total song length
        audio.currentTime = (clickX / width) * duration; // Sets song to the clicked time
    }

    // Show and highlight lyrics (by Aaska)
    // Displays lyrics and highlights the current line
    function updateLyrics(currentTime) {
        const songLyrics = songs[currentSongIndex].lyrics; // Gets lyrics for current song
        let lyricsHTML = ''; // Builds HTML for lyrics
        let foundCurrent = false; // Tracks if current lyric is found

        // Loop through lyrics to find the current one
        for (let i = 0; i < songLyrics.length; i++) {
            const lyric = songLyrics[i];
            const nextLyric = songLyrics[i + 1];
            // Check if current time is between this lyric and the next
            const isCurrentLyric = nextLyric ? currentTime >= lyric.time && currentTime < nextLyric.time : currentTime >= lyric.time;

            if (isCurrentLyric) {
                lyricsHTML += `<p class="current">${lyric.text}</p>`; // Highlight current lyric
                foundCurrent = true;
            } else {
                lyricsHTML += `<p>${lyric.text}</p>`; // Add non-current lyric
            }
        }

        // Update lyrics display
        if (lyricsHTML) {
            lyrics.innerHTML = lyricsHTML;

            // 📜 Scroll to the current lyric smoothly
            if (foundCurrent) {
                const currentLyric = lyrics.querySelector('.current');
                if (currentLyric) {
                    currentLyric.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }
    }

    // Add or remove a song from favorites (by Aishmita)
    // Toggles a song as a favorite and updates the heart icon
    function toggleFavorite() {
        const index = favorites.indexOf(currentSongIndex); // Check if song is in favorites
        if (index === -1) {
            favorites.push(currentSongIndex); // Add song to favorites
            favoriteBtn.classList.add('active'); // Highlight heart icon
            favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>'; // Filled heart
        } else {
            favorites.splice(index, 1); // Remove song from favorites
            favoriteBtn.classList.remove('active'); // Unhighlight heart icon
            favoriteBtn.innerHTML = '<i class="far fa-heart"></i>'; // Empty heart
        }
        localStorage.setItem('favorites', JSON.stringify(favorites)); // Save favorites to localStorage
        updateFavoritesList(); // Update favorites list display
    }

    // Update the heart icon for the current song (by Aishmita)
    // Shows if the current song is favorited
    function updateFavoriteButton() {
        if (favorites.includes(currentSongIndex)) {
            favoriteBtn.classList.add('active'); // Highlight heart
            favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>'; // Filled heart
        } else {
            favoriteBtn.classList.remove('active'); // Unhighlight heart
            favoriteBtn.innerHTML = '<i class="far fa-heart"></i>'; // Empty heart
        }
    }

    // Show the favorites list in the sidebar (by Aishmita)
    // Displays all favorite songs
    function updateFavoritesList() {
        favoritesList.innerHTML = ''; // Clear the current list
        if (favorites.length === 0) {
            favoritesList.innerHTML = '<li class="no-favorites">No favorites yet</li>'; // Show if no favorites
            return;
        }

        // Add each favorite song to the list
        favorites.forEach(index => {
            const song = songs[index];
            const li = document.createElement('li'); // Create a list item
            li.innerHTML = `
                <img src="${song.poster}" alt="${song.title}">
                <div class="song-info">
                    <div class="song-title">${song.title}</div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            `;
            // Play the song when clicked
            li.addEventListener('click', () => {
                currentSongIndex = index;
                loadSong(index);
                audio.play();
                isPlaying = true;
                playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            });
            favoritesList.appendChild(li); // Add to sidebar
        });
    }

    // Fill the playlist with all songs (by Aishmita)
    // Shows all songs in the playlist section
    function populatePlaylist() {
        songs.forEach((song, index) => {
            const li = document.createElement('li'); // Create a list item
            li.innerHTML = `
                <img src="${song.poster}" alt="${song.title}" class="song-poster">
                <div class="song-details">
                    <div class="song-title">${song.title}</div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            `;
            // Play the song when clicked
            li.addEventListener('click', () => {
                currentSongIndex = index;
                loadSong(index);
                audio.play();
                isPlaying = true;
                playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            });
            playlist.appendChild(li); // Add to playlist
        });
    }

    // Log out the user (by Aaska)
    // Clears login status and goes back to login page
    function logout() {
        sessionStorage.removeItem('isLoggedIn'); // Remove login flag
        window.location.href = 'login.html'; // Redirect to login page
    }

    // Connect buttons to actions (by Prashant)
    // Makes buttons work when clicked
    playBtn.addEventListener('click', playPause); // Play/pause button
    prevBtn.addEventListener('click', playPrevSong); // Previous song button
    nextBtn.addEventListener('click', playNextSong); // Next song button
    audio.addEventListener('timeupdate', updateProgress); // Updates progress as song plays
    audio.addEventListener('ended', playNextSong); // Plays next song when current ends
    favoriteBtn.addEventListener('click', toggleFavorite); // Favorite button

    // Handle progress bar dragging (by Prashant)
    // Lets users drag the progress bar to skip in the song
    let isDragging = false; // Tracks if user is dragging the progress bar

    progressContainer.addEventListener('mousedown', (e) => {
        isDragging = true; // Start dragging
        setProgressWithEvent(e); // Set song time on click
    });

    progressContainer.addEventListener('mousemove', (e) => {
        if (isDragging) {
            setProgressWithEvent(e); // Update song time while dragging
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false; // Stop dragging
    });

    // Helper function for progress bar (by Prashant)
    // Calculates and sets the song time when clicking/dragging
    function setProgressWithEvent(e) {
        const width = progressContainer.clientWidth; // Progress bar width
        const clickX = e.offsetX; // Where user clicked
        const duration = audio.duration; // Total song length

        if (!isNaN(duration)) {
            const newTime = (clickX / width) * duration; // Calculate new time
            audio.currentTime = newTime; // Set song to new time
        }
    }

    // Set up the player when page loads (by Prashant)
    // Gets everything ready
    populatePlaylist(); // Fill the playlist
    updateFavoritesList(); // Show favorites
    loadSong(currentSongIndex); // Load the first song
});