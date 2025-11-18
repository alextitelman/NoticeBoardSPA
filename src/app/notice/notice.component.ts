import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GoogleMapsModule } from '@angular/google-maps';

interface Story {
  id: number;
  title: string;
  message: string;
  postedBy: string;
  postedOn: Date;
  imageUrl: string;
  location?: {
    lat: number;
    lng: number;
  };
  address?: string;
}

@Component({
  selector: 'app-notice',
  standalone: true,
  templateUrl: './notice.component.html',
  styleUrls: ['./notice.component.css'],
  imports: [CommonModule, FormsModule, GoogleMapsModule],
})

export class NoticeComponent implements OnInit {
  stories: Story[] = [];
  filteredStories: Story[] = [];
  newStory: Partial<Story> = {};
  searchText: string = '';
  apiUrl = 'http://localhost:5000/api/stories'; // REST API endpoint

  
  mapCenter = { lat: 0, lng: 0 }; // default fallback
  mapZoom = 12;
  markerPosition: { lat: number; lng: number } | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadStories();
  }

  get isEditMode(): boolean {
    return !!this.newStory.id;
  }

  setCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.mapCenter = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
        },
        (error) => console.warn('Geolocation failed, using default', error)
      );
    }
  }
  
  // Load all stories from server
  loadStories() {
    this.http.get<Story[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.stories = data;
        this.filteredStories = [...this.stories];
      },
      error: (err) => console.error('Failed to load stories', err),
    });
  }

  // Search/filter stories locally
  search() {
    const text = this.searchText.trim().toLowerCase();
    if (!text) {
      this.filteredStories = [...this.stories];
    } else {
      this.filteredStories = this.stories.filter(
        (s) =>
          s.title.toLowerCase().includes(text) ||
          s.message.toLowerCase().includes(text) ||
          s.postedBy.toLowerCase().includes(text)
      );
    }
  }

  // Create a new story
  createStory() {
    if (!this.newStory.title || !this.newStory.message || !this.newStory.imageUrl) return;

    const payload = {
      title: this.newStory.title,
      message: this.newStory.message,
      postedBy: this.newStory.postedBy || 'Anonymous',
      imageUrl: this.newStory.imageUrl,
      
    };

    this.http.post<Story>(this.apiUrl, payload).subscribe({
      next: (createdStory) => {
        this.stories.push(createdStory);
        this.filteredStories = [...this.stories];
        this.newStory = {};
      },
      error: (err) => console.error('Failed to create story', err),
    });
  }
  
  
  // Edit a story: populate form
  editStory(story: Story) {
  this.newStory = { ...story };
  this.markerPosition = null;  
}

  // Update an existing story
  updateStory() {
    if (!this.newStory.id) {
       console.warn('Cannot update: story ID is missing.');
       return;
    }

    const payload = {
      title: this.newStory.title,
      message: this.newStory.message,
      postedBy: this.newStory.postedBy || 'Anonymous',
      imageUrl: this.newStory.imageUrl,
      location: this.newStory.location,  // preserve location
       address: this.newStory.address  
    };

    this.http.put<Story>(`${this.apiUrl}/${this.newStory.id}`, payload).subscribe({
      next: (updatedStory) => {
        const index = this.stories.findIndex((s) => s.id === updatedStory.id);
        if (index > -1) this.stories[index] = updatedStory;
        this.filteredStories = [...this.stories];
        this.newStory = {};
      },
      error: (err) => console.error('Failed to update story', err),
    });
  }

  // Delete a story
  deleteStory(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.stories = this.stories.filter((s) => s.id !== id);
        this.filteredStories = [...this.stories];
      },
      error: (err) => console.error('Failed to delete story', err),
    });
  }

  // Clear form and search
  clearSearchEditor() {
    this.newStory = {};
    this.searchText = '';
    this.filteredStories = [...this.stories];
  }

  placeMarker(event: google.maps.MapMouseEvent) {
  if (!event.latLng) return;

  const lat = event.latLng.lat();
  const lng = event.latLng.lng();
  this.markerPosition = { lat, lng };
  this.newStory.location = { lat, lng };

  const geocoder = new google.maps.Geocoder();
  geocoder.geocode({ location: this.newStory.location }, (results, status) => {
    if (status === 'OK' && results && results[0]) {
      this.newStory.address = results[0].formatted_address;
    } else {
      this.newStory.address = '';
    }
  });
}

}




