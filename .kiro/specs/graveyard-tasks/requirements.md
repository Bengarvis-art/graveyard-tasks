# Requirements — Graveyard Tasks (Kiroween 2026, Costume Contest)

## Introduction
Graveyard Tasks is a single-page haunted to-do app. Unfinished tasks rise as
ghosts, completed tasks are laid to rest, and overdue tasks become restless
spirits. It must work offline in the browser with no backend and no build step.

## Glossary
- **Alive task:** not completed and not overdue.
- **Restless task:** not completed and past its due date.
- **Laid to rest:** completed task. Completing one saves a soul.
- **Streak:** consecutive days (ending today or yesterday) with at least one completion.

## Requirements

### Requirement 1: Task CRUD
**User Story:** As a user, I want to add, edit, and delete tasks so I can manage my list.
#### Acceptance Criteria
1. WHEN the user submits the form with a non-empty title THEN the system SHALL create a task with title, optional due date, priority (low/medium/high), and optional notes.
2. WHEN the user clicks edit on a task THEN the system SHALL load that task into the form and save changes on submit.
3. WHEN the user clicks delete on a task THEN the system SHALL remove it immediately.
4. WHEN the title is empty THEN the system SHALL NOT create a task.

### Requirement 2: Completion and souls
**User Story:** As a user, I want to mark tasks done so their souls are saved.
#### Acceptance Criteria
1. WHEN the user toggles a task to done THEN the system SHALL record completedAt and increment the souls-saved count.
2. WHEN the user toggles a done task back THEN the system SHALL clear completedAt and decrement the count.
3. WHEN a task is done THEN the system SHALL display it struck through with a "Laid to rest" badge.

### Requirement 3: Due dates and restless spirits
**User Story:** As a user, I want overdue tasks to stand out so I notice them.
#### Acceptance Criteria
1. WHEN a task is not done and its due date is before today THEN the system SHALL classify it as restless.
2. WHEN a task is restless THEN the system SHALL style it red with a "Restless — overdue" badge.
3. WHEN a task is due today THEN the system SHALL label it "Due today".

### Requirement 4: Filtering, search, sorting
**User Story:** As a user, I want to find tasks quickly.
#### Acceptance Criteria
1. WHEN the user selects All / Alive / Restless / Laid to rest THEN the system SHALL show only matching tasks, with counts on each filter.
2. WHEN the user types in search THEN the system SHALL filter by title or notes, case-insensitively.
3. WHEN the user changes sort THEN the system SHALL order by due date, priority, newest, or oldest.

### Requirement 5: Streak and statistics
**User Story:** As a user, I want to see my progress so I stay motivated.
#### Acceptance Criteria
1. WHEN the page loads THEN the system SHALL show counts for alive, restless, laid to rest, souls saved, and day streak.
2. WHEN computing the streak THEN the system SHALL count consecutive days ending today or yesterday with at least one completion.

### Requirement 6: Persistence
**User Story:** As a user, I want my tasks to survive a page reload.
#### Acceptance Criteria
1. WHEN tasks change THEN the system SHALL persist them to localStorage under `graveyard-tasks-v1`.
2. WHEN the page loads with no saved data THEN the system SHALL seed three example tasks (one alive, one restless, one laid to rest).
3. WHEN saved data is corrupt THEN the system SHALL fall back to the seed data.

### Requirement 7: Costume Contest design
**User Story:** As a judge, I want a haunting, polished, unforgettable interface.
#### Acceptance Criteria
1. WHEN the page loads THEN the system SHALL present a dark graveyard theme: glowing pumpkins, moon, fog, floating ghosts, and bats.
2. WHEN viewed on a phone THEN the system SHALL remain readable and usable (responsive layout).
3. WHEN the user prefers reduced motion THEN the system SHALL disable animations.
4. WHEN the user navigates by keyboard THEN the system SHALL show visible focus and use labelled controls.
