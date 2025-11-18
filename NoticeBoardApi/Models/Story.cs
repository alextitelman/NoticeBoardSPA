using System;

namespace NoticeBoardApi.Models;

    public class Story
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Message { get; set; }
        public string PostedBy { get; set; }
        public DateTime PostedOn { get; set; }
        public string ImageUrl { get; set; }

        public double Latitude { get; set; }
        public double Longitude { get; set; }
        public GeoLocation? Location { get; set; }
        public string? Address { get; set; }

        public class GeoLocation
        {
            public double Lat { get; set; }
            public double Lng { get; set; }
        }
    }
