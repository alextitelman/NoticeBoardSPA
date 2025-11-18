using NoticeBoardApi.Models;
using System.Text.Json;


namespace NoticeBoardApi.Services;

    public class StoryService
    {
        private readonly string _filePath = "stories.json";

        public StoryService()
        {
            if (!File.Exists(_filePath))
            {
                File.WriteAllText(_filePath, "[]");
            }
        }

        public List<Story> GetAll()
        {
            var json = File.ReadAllText(_filePath);
            return JsonSerializer.Deserialize<List<Story>>(json) ?? new List<Story>();
        }

        public Story? Get(int id)
        {
            return GetAll().FirstOrDefault(s => s.Id == id);
        }

        public Story Add(Story story)
        {
            var stories = GetAll();
            story.Id = stories.Count > 0 ? stories.Max(s => s.Id) + 1 : 1;
            story.PostedOn = DateTime.Now;
            stories.Add(story);
            SaveAll(stories);
            return story;
        }

        public bool Update(int id, Story story)
        {
            var stories = GetAll();
            var index = stories.FindIndex(s => s.Id == id);
            if (index == -1) return false;

            story.Id = id;
            story.PostedOn = DateTime.Now;
            stories[index] = story;
            SaveAll(stories);
            return true;
        }

        public bool Delete(int id)
        {
            var stories = GetAll();
            var story = stories.FirstOrDefault(s => s.Id == id);
            if (story == null) return false;

            stories.Remove(story);
            SaveAll(stories);
            return true;
        }

        private void SaveAll(List<Story> stories)
        {
            var json = JsonSerializer.Serialize(stories, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_filePath, json);
        }
    }
  

