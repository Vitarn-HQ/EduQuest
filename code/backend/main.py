from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="EduQuest API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Quest(BaseModel):
    id: int
    title: str
    description: str
    difficulty: str
    xp_reward: int
    skill_points: int
    status: str
    skills: List[str]
    objectives: List[str]

class PlayerStats(BaseModel):
    level: int
    xp: int
    xp_to_next: int
    skill_points: int
    completed_quests: int
    total_quests: int
    title: str

class Progress(BaseModel):
    quest_id: int
    completed_objectives: List[str]
    current_objective: str
    progress_percentage: float

@app.get("/")
async def root():
    return {"message": "EduQuest API - RPG-Based Learning Path", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/quests", response_model=List[Quest])
async def get_quests():
    quests = [
        {
            "id": 1,
            "title": "JavaScript Fundamentals",
            "description": "Master the basics of JavaScript programming",
            "difficulty": "Beginner",
            "xp_reward": 100,
            "skill_points": 1,
            "status": "completed",
            "skills": ["Variables", "Functions", "Loops"],
            "objectives": ["Complete lessons", "Build project", "Pass quiz"]
        },
        {
            "id": 2,
            "title": "React Components",
            "description": "Build reusable UI components with React",
            "difficulty": "Intermediate",
            "xp_reward": 200,
            "skill_points": 2,
            "status": "in-progress",
            "skills": ["JSX", "Props", "State"],
            "objectives": ["Learn JSX", "Create components", "Manage state"]
        },
        {
            "id": 3,
            "title": "API Integration",
            "description": "Connect your apps to external APIs",
            "difficulty": "Intermediate",
            "xp_reward": 250,
            "skill_points": 2,
            "status": "locked",
            "skills": ["Fetch", "Async/Await", "REST"],
            "objectives": ["Understand REST", "Implement fetch", "Handle errors"]
        },
        {
            "id": 4,
            "title": "Database Design",
            "description": "Design and implement database schemas",
            "difficulty": "Advanced",
            "xp_reward": 300,
            "skill_points": 3,
            "status": "locked",
            "skills": ["SQL", "Normalization", "Indexing"],
            "objectives": ["Learn SQL", "Design schema", "Optimize queries"]
        },
    ]
    return quests

@app.get("/api/quests/{quest_id}", response_model=Quest)
async def get_quest(quest_id: int):
    quests = await get_quests()
    for quest in quests:
        if quest["id"] == quest_id:
            return quest
    raise HTTPException(status_code=404, detail="Quest not found")

@app.get("/api/player-stats", response_model=PlayerStats)
async def get_player_stats():
    return PlayerStats(
        level=5,
        xp=750,
        xp_to_next=1000,
        skill_points=3,
        completed_quests=12,
        total_quests=50,
        title="Software Apprentice"
    )

@app.post("/api/quests/{quest_id}/start")
async def start_quest(quest_id: int):
    return {
        "message": "Quest started",
        "quest_id": quest_id,
        "status": "in-progress",
        "started_at": datetime.now().isoformat()
    }

@app.post("/api/quests/{quest_id}/complete")
async def complete_quest(quest_id: int):
    return {
        "message": "Quest completed",
        "quest_id": quest_id,
        "xp_gained": random.randint(100, 300),
        "skill_points_gained": random.randint(1, 3),
        "completed_at": datetime.now().isoformat()
    }

@app.get("/api/progress/{quest_id}", response_model=Progress)
async def get_quest_progress(quest_id: int):
    return Progress(
        quest_id=quest_id,
        completed_objectives=["Complete lessons"],
        current_objective="Build project",
        progress_percentage=33.3
    )

@app.post("/api/progress/{quest_id}/update")
async def update_progress(quest_id: int, objective: str):
    return {
        "message": "Progress updated",
        "quest_id": quest_id,
        "objective_completed": objective,
        "updated_at": datetime.now().isoformat()
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
