using Microsoft.AspNetCore.Mvc;
using NoticeBoardApi.Models;
using NoticeBoardApi.Services;

namespace NoticeBoardApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StoriesController : ControllerBase
    {
        private readonly StoryService _storyService;

        public StoriesController(StoryService storyService)
        {
            _storyService = storyService;
        }

        [HttpGet]
        public ActionResult<List<Story>> GetAll()
        {
            return _storyService.GetAll();
        }

        [HttpGet("{id}")]
        public ActionResult<Story> Get(int id)
        {
            var story = _storyService.Get(id);
            if (story == null) return NotFound();
            return story;
        }

        [HttpPost]
        public ActionResult<Story> Add([FromBody] Story story)
        {
            var added = _storyService.Add(story);
            return CreatedAtAction(nameof(Get), new { id = added.Id }, added);
        }

        [HttpPut("{id}")]
        public ActionResult<Story> Update(int id, [FromBody] Story story)
        {
            var existing = _storyService.Get(id);
            if (existing == null) return NotFound();

            existing.Title = story.Title ?? existing.Title;
            existing.Message = story.Message ?? existing.Message;
            existing.PostedBy = story.PostedBy ?? existing.PostedBy;
            existing.ImageUrl = story.ImageUrl ?? existing.ImageUrl;

            bool updated = _storyService.Update(id, existing);
            if (!updated) return NotFound();

            return Ok(existing);
        }
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            if (_storyService.Delete(id)) return NoContent();
            return NotFound();
        }
    }
}
