document.addEventListener('DOMContentLoaded', () => {
    const muteButton = document.getElementById('mute-button');
    const cameraButton = document.getElementById('camera-button');
    const endCallButton = document.getElementById('end-call-button');
    const videoTiles = document.querySelectorAll('.video-tile');

    // Placeholder for mute/unmute functionality
    let isMuted = false;
    muteButton.addEventListener('click', () => {
        isMuted = !isMuted;
        muteButton.textContent = isMuted ? 'Unmute' : 'Mute';
        console.log(isMuted ? 'Audio Muted' : 'Audio Unmuted');
    });

    // Placeholder for camera on/off functionality
    let isCameraOff = true; // Initial state as per button text "Camera Off"
    cameraButton.addEventListener('click', () => {
        isCameraOff = !isCameraOff;
        cameraButton.textContent = isCameraOff ? 'Camera On' : 'Camera Off';
        console.log(isCameraOff ? 'Camera Off' : 'Camera On');
    });

    // Placeholder for end call functionality
    endCallButton.addEventListener('click', () => {
        console.log('Call Ended');
        // In a real app, this would redirect or close the call interface
        alert('Call Ended!');
        // Remove video tiles as a visual cue
        videoTiles.forEach(tile => tile.style.display = 'none');
        // Disable buttons after ending call
        muteButton.disabled = true;
        cameraButton.disabled = true;
        endCallButton.disabled = true;
    });

    // Log to confirm script is loaded and elements are found
    if (muteButton && cameraButton && endCallButton) {
        console.log('Control buttons initialized.');
    } else {
        console.error('Could not find one or more control buttons.');
    }

    if (videoTiles.length > 0) {
        console.log(`${videoTiles.length} video tiles found.`);
    } else {
        console.warn('No video tiles found.');
    }
});
