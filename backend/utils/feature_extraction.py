import librosa
import numpy as np
import parselmouth

def extract_features(audio_path):
    y, sr = librosa.load(audio_path, sr=16000)
    
    snd = parselmouth.Sound(audio_path)
    pitch = snd.to_pitch()
    mean_pitch = pitch.selected_array['frequency'].mean()

    mfccs = np.mean(librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13), axis=1)
    jitter = np.std(librosa.feature.zero_crossing_rate(y))
    shimmer = np.std(librosa.feature.rms(y=y))

    features = np.hstack([mean_pitch, mfccs, jitter, shimmer])
    return features
