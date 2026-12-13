import { type InferSelectModel, type InferInsertModel } from 'drizzle-orm'
import { defineRelations } from 'drizzle-orm'
import { primaryKey, integer, sqliteTable, text, real } from 'drizzle-orm/sqlite-core';
import { sql } from "drizzle-orm";



// userland
export const accessCode = sqliteTable('access_code', {
	id: integer('id').primaryKey(),
	alias: text(),
	active: integer({ mode: "boolean"}).default(0),
	scope: text({ mode: "json" }).default(`{
		"guides": [
    "twine/projects/your-first-story",
    "twine/applications/start-a-story.md",
    "twine/concepts/create-passage.md",
    "twine/concepts/link-passages.md",
    "twine/concepts/branching-paths.md",
    "twine/applications/story-with-multiple-endings.md"],
    "library:[]"}`),
	owner: integer().references(() => user.id),
	created: text( { mode: "timestamp" } ).default(sql`(CURRENT_TIMESTAMP)`),
	check: text().default("No check text provided!")
})
export type AccessCode = typeof accessCode.$inferSelect;

export const event = sqliteTable('event', {
	id: text('id').primaryKey(),
	timestamp: integer({mode: 'timestamp'}).defaultNow(),
	navFrom: text(), // the URL the event was triggered from
	navTo: text(), // the URL the event navigated the user to, if applicable
	newData: text({ mode: 'json'}).default(`{"deleted": [], "created": [], "modified": []}`), // JSON representations of the new database objects created by the event, if applicable
	userId: integer().references(() => user.id),
	codeId: integer().references(() => accessCode.id)
})



export const user = sqliteTable('user', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	email: text('email'),
	username: text('username'),
	passwordHash: text('password_hash'),
	codeId: integer().references(() => accessCode.id)
});



// TODO: refactor: apply these columns to any element that can be saved to the user's profile
// export const userSaveable = {
// 	savedAt: integer({ mode: 'timestamp' }).defaultNow(),
// 	userId: integer('user_id').references(() => user.id)
// }




export const session = sqliteTable('session', {
	id: text('id').primaryKey(),
	userId: integer('user_id').references(() => user.id),
	expiresAt: integer('expires_at', { mode: 'timestamp' }),
	codeId: integer().references(() => accessCode.id),
	alias: text().default("No alias")
});


export const userToAccessCode = sqliteTable('user_to_access_code', {
		codeId: integer().references(() => accessCode.id),
		userId: integer().references(() => user.id)
	},
	(t) => [primaryKey({ columns: [t.codeId, t.userId] })]
)


export type Session = typeof session.$inferSelect;
export type User = typeof user.$inferSelect;

// Library Elements
export const element = sqliteTable('element', {
	// table schema contain exclusively read-only properties. Relational fields are expressed in other areas of this file.
	id: integer('id').primaryKey(),
	path: text('path'),
	title: text('title'),
	short: text('short').default("Short description"),
	long: text('long').default("Long description"),
	authors: text().default("CodeVA Curriculum"),
	content: text(),
	link: text(),
	image: text().default('/images/default-thumbnail.png'),
	file: text(),
	hidden: integer({ mode: 'boolean' }),
	gradesAbbr: text(),
	standardsAbbr: text(),
	materials: text().default('[]'),
	duration: integer()
})
export type Element = typeof element.$inferSelect;

export const activity = sqliteTable('activity', {
	id: integer().primaryKey(),
	title: text(),
	assessmentLink: text(),
	short: text(),
	source: text(),
	standardsRaw: text()
})
export type Activity = typeof activity.$inferSelect;

export const activityToStandard = sqliteTable('activity_to_standard', {
		activityId: integer().references(() => activity.id),
		standardId: integer().references(() => standard.id)
	},
	(t) => [primaryKey({ columns: [t.activityId, t.standardId] })]
)

export const child_element_ref = sqliteTable('child_element_ref', {
		index: integer(),
		parent_id: integer().references(() => element.id),
		child_id: integer().references(() => element.id),
		id: integer().primaryKey()
	}
	// (t) => [primaryKey({ columns: [t.parent_id, t.child_id] })]
)

export const collection = sqliteTable('collection', {
	id: integer().primaryKey(),
	title: text(),
	short: text(),
	image: text(),
	elementId: integer().references(() => element.id)
})
export type Collection = typeof collection.$inferSelect;

// // Subjects & Courses
export const subject = sqliteTable('subject', {
	id: integer('id').primaryKey(),
	title: text(),
	abbr: text(),
	subjectId: integer('subject_id').references(() => subject.id),
	strands: text({ mode: 'json' })
})
export type Subject = typeof subject.$inferSelect;

// Static content: grade levels, audiences, element types
export const grade = sqliteTable('grade', {
	id: integer('id').primaryKey(),
	title: text(),
	abbr: text()
})
export type Grade = typeof grade.$inferSelect

export const tag = sqliteTable('tag', {
	id: integer('id').primaryKey(),
	title: text()
})

export const audience = sqliteTable('audience', {
	id: integer('id').primaryKey(),
	title: text()
})
export type Audience = typeof audience.$inferSelect

export const elementType = sqliteTable('element_type', {
	id: integer('id').primaryKey(),
	title: text()
})
export type ElementType = typeof elementType.$inferSelect

// static content pivot tables
export const elementToGrade = sqliteTable('element_to_grade', {
		elementId: integer('element_id').references(() => element.id),
		gradeId: integer('grade_id').references(() => grade.id)
	},
	(t) => [primaryKey({ columns: [t.elementId, t.gradeId] })]
)
export const elementToAudience= sqliteTable('element_to_audience', {
		elementId: integer('element_id').references(() => element.id),
		audienceId: integer('audience_id').references(() => audience.id)
	},
	(t) => [primaryKey({ columns: [t.elementId, t.audienceId] })]
)
export const elementToType = sqliteTable('element_to_type', {
		elementId: integer('element_id').references(() => element.id),
		typeId: integer('type_id').references(() => elementType.id)
	},
	(t) => [primaryKey({ columns: [t.elementId, t.typeId] })]
)
export const elementToTag = sqliteTable('element_to_tag', {
		elementId: integer('element_id').references(() => element.id),
		tagId: integer('tag_id').references(() => tag.id)
	},
	(t) => [primaryKey({ columns: [t.elementId, t.tagId] })]
)
export const elementToSubj = sqliteTable('element_to_subj', {
		elementId: integer('element_id').references(() => element.id),
		subjectId: integer('subject_id').references(() => subject.id)
	},
	(t) => [primaryKey({ columns: [t.elementId, t.subjectId] })]
)
export const standard = sqliteTable('standard', {
	id: integer('id').primaryKey(),
	abbr: text(),
	title: text(),
	gradeId: integer('grade_id').references(() => grade.id),
	subjectId: integer('subject_id').references(() => subject.id),
	text: text(), // HTML
	subs: text({ mode: 'json'})
})
export type Standard = typeof standard.$inferSelect

export const elementToStandard = sqliteTable('element_to_standard', {
	elementId: integer('element_id').references(() => element.id),
	standardId: integer('standard_id').references(() => standard.id)
},
	(t) => [primaryKey({ columns: [t.elementId, t.standardId]})]
)


// Trail Guide Stuff


// export const projectRelations = relations({ project, user, node }, (r) => ({
// 	project: {
// 		nodes: r.many.node({
// 			from: r.project.id.through(r.pivotNodeProject.projectId),
// 			to: r.node.id.through(r.pivotNodeProject.nodeId)
// 		})
// 	},
// 	user: {
// 		savedProjects: r.many.project({
// 			from: r.project.id.through(r.pivotUserProject.project.id),
// 			to: r.user.id.through(r.pivotUserProject.user.id)
// 		})
// 	},
// 	node: {
// 		projects: r.many.project()
// 	}
// }))

export const pivotUserElement = sqliteTable('pivot_user_element', {
	userId: integer('user_id').references(() => user.id),
	elementId: integer('element_id').references(() => element.id)
},
	(t) => [primaryKey({ columns: [t.userId, t.elementId]})]
)


export const guide = sqliteTable('guide', {
	id: integer('id').primaryKey(),
	title: text('title'),
	path: text('path'),
	short: text('short'),
	long: text('long'),
	editor: text(),
	image: text('image')
})
export type Guide = typeof guide.$inferSelect;

export const node = sqliteTable('node', {
	id: integer('id').primaryKey(),
	recommended: integer({ mode: 'boolean'}).default(false),
	path: text(),
	title: text('title'),
	short: text(),
	long: text(),
	type: text({ enum: ["cache", "tutorial"]}),
	content: text('content'), // HTML
	video: text('video'),
	x: real('x'),
	y: real('y'),
	uid: text(),
	guide: integer('guide_id').references(() => guide.id),
	quickTake: text(),
	duration: integer()
})
export type Node = typeof node.$inferSelect

export const project = sqliteTable('project', {
	id: integer().primaryKey(),
	hidden: integer({ mode: 'boolean' }).default(false),
	title: text(),
	content: text(), // HTML
	video: text(),
	short: text().default("No short description given!"),
	long: text().default("No description given!"),
	authors: text().default("CodeVA"),
	difficulty: integer(),
	icon: text(),
	guide: integer('guide_id').references(() => guide.id),
	nodes: text({ mode: 'json' }),
	path: text()
})
export type Project = InferSelectModel<typeof project>

export const pivotUserProject = sqliteTable('pivot_user_project', {
	id: integer().primaryKey(),
	userId: integer('user_id').references(() => user.id),
	itemId: integer().references(() => project.id),
	complete: integer({ mode: 'boolean' }).default(false),
	date: text({ mode: "timestamp"}).default(sql`(CURRENT_TIMESTAMP)`)
},
	(t) => [primaryKey({ columns: [t.userId, t.itemId]})]
)

export const pivotNodeProject = sqliteTable('pivot_node_project', {
	nodeId: integer('node_id').references(() => node.id),
	projectId: integer('project_id').references(() => project.id),
	optional: integer({ mode: 'boolean' }).default(false),
	index: integer()
},
	(t) => [primaryKey({ columns: [t.nodeId, t.projectId]})]
)
export const edge = sqliteTable('edge', {
	id: integer('id').primaryKey(),
	uid: text('uid'),
	from: integer('from').references(() => node.id),
	to: integer('to').references(() => node.id),
	guide: integer('guide_id').references(() => guide.id),
	fromSide: text({ enum: ["left", "right", "top", "bottom"]}),
	toSide: text({ enum: ["left", "right", "top", "bottom"]})
})
export type Edge = typeof edge.$inferSelect


export const user_to_node = sqliteTable('user_to_node', {
		id: integer().primaryKey(),
		userId: integer('userId').references(() => user.id),
		itemId: integer().references(() => node.id),
		complete: integer({ mode: 'boolean' }).default(false),
		date: text({ mode: "timestamp"}).default(sql`(CURRENT_TIMESTAMP)`)
	}
)
export const user_to_question = sqliteTable('user_to_question', {
	id: integer().primaryKey(),
	userId: integer('userId').references(() => user.id),
	itemId: integer().references(() => question.id),
	answer: text(),
	complete: integer({ mode: 'boolean' }),
	date: text( { mode: "timestamp" } ).default(sql`(CURRENT_TIMESTAMP)`)
}
)

export const question = sqliteTable('question', {
	id: integer('id').primaryKey(),
	title: text(),
	raw: text({ mode: 'json' }),
	content: text('content'), //HTML
	options: text({ mode: 'json' }),
	node: integer('node_id').references(() => node.id)
})
export type Question = typeof question.$inferSelect

export const prompt = sqliteTable('prompt', {
	id: integer('id').primaryKey(),
	title: text(),
	raw: text({mode: 'json'}),
	content: text(),
	node: integer('node_id').references(() => node.id)
})
export type Prompt = typeof prompt.$inferSelect
export const userToPrompt = sqliteTable('user_to_prompt', {
	id: integer().primaryKey(),
	userId: integer('userId').references(() => user.id),
	itemId: integer().references(() => prompt.id),
	answer: text(),
	complete: integer({ mode: 'boolean' }),
	date: text( { mode: "timestamp" } ).default(sql`(CURRENT_TIMESTAMP)`)
}
)

export const nodeGroup = sqliteTable('node_group', {
	id: integer('id').primaryKey(),
	alias: text().default('$default'),
	projectId: integer('project_id').references(() => project.id)
})
export type NodeGroup = typeof nodeGroup.$inferSelect

export const nodeToNodeGroup= sqliteTable('node_to_group', {
		nodeId: integer('node_id').references(()=>node.id),
		groupId: integer('group_id').references(() => nodeGroup.id),
		projectId: integer('project_id').references(() => project.id),
		optional: integer({ mode: 'boolean' }).default(false),
		index: integer()
	},
	(t) => [primaryKey({ columns: [t.nodeId, t.groupId]})]
)

export const projectToNodeGroup = sqliteTable('project_to_nodes', {
		groupId: integer('group_id').references(() => nodeGroup.id),
		projectId: integer('project_id').references(() => project.id),
		index: integer()
	},
	(t) => [primaryKey({ columns: [t.projectId, t.groupId]})]
)
