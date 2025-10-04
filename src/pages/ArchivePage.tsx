import { motion, AnimatePresence } from 'framer-motion';
import { useAppData } from '../hooks/useAppData';
import { Task, Topic } from '../types';

interface ArchivePageProps extends ReturnType<typeof useAppData> {}

const ArchivePage = (props: ArchivePageProps) => {
  const archivedTasksByTopic = props.data.topics.reduce((acc, topic) => {
    const tasks = props.getArchivedTasksByTopic(topic.id);
    if (tasks.length > 0) {
      acc[topic.id] = { topic, tasks };
    }
    return acc;
  }, {} as Record<string, { topic: Topic; tasks: Task[] }>);

  const hasArchivedTasks = Object.keys(archivedTasksByTopic).length > 0;
  const totalArchivedTasks = props.data.archivedTasks.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-dark-text">
          <span className="text-primary-orange">Archive</span>
        </h1>
        <p className="text-dark-text-secondary text-lg">
          {totalArchivedTasks} completed task{totalArchivedTasks !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Archive Content */}
      {!hasArchivedTasks ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-6">📦</div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-dark-text">
              No completed tasks yet
            </h2>
            <p className="text-dark-text-secondary max-w-md mx-auto">
              Once you complete tasks, they'll appear here in your archive. 
              Keep working on your tasks to build up your accomplishments!
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-8">
          <AnimatePresence>
            {Object.values(archivedTasksByTopic).map(({ topic, tasks }) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3">
                  <span className="px-4 py-2 bg-primary-orange text-white rounded-full font-medium">
                    {topic.name}
                  </span>
                  <span className="text-dark-text-secondary">
                    {tasks.length} completed task{tasks.length !== 1 ? 's' : ''}
                  </span>
                </div>

                <div className="grid gap-4">
                  <AnimatePresence>
                    {tasks
                      .sort((a, b) => (b.completedAt?.getTime() || 0) - (a.completedAt?.getTime() || 0))
                      .map((task) => (
                        <motion.div
                          key={task.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="card group"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 space-y-2">
                                <h3 className="font-medium text-dark-text">
                                  {task.title}
                                </h3>
                                
                                {task.description && (
                                  <p className="text-sm text-dark-text-secondary">
                                    {task.description}
                                  </p>
                                )}
                              </div>
                              
                              <div className="flex items-center space-x-2 text-primary-orange">
                                <span className="text-lg">✅</span>
                                <span className="text-sm font-medium">Completed</span>
                              </div>
                            </div>

                            {task.subtasks.length > 0 && (
                              <div className="space-y-2">
                                <h4 className="text-sm font-medium text-dark-text-secondary">
                                  Subtasks ({task.subtasks.filter(s => s.completed).length}/{task.subtasks.length})
                                </h4>
                                <div className="space-y-1">
                                  {task.subtasks.map((subtask) => (
                                    <div
                                      key={subtask.id}
                                      className="flex items-center space-x-2 text-sm"
                                    >
                                      <span
                                        className={`
                                          ${subtask.completed 
                                            ? 'text-primary-orange' 
                                            : 'text-dark-text-secondary'
                                          }
                                        `}
                                      >
                                        {subtask.completed ? '✓' : '○'}
                                      </span>
                                      <span
                                        className={`
                                          ${subtask.completed 
                                            ? 'text-dark-text line-through' 
                                            : 'text-dark-text-secondary'
                                          }
                                        `}
                                      >
                                        {subtask.title}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="flex items-center justify-between text-xs text-dark-text-secondary pt-2 border-t border-dark-bg-lighter">
                              <span>
                                Created {task.createdAt.toLocaleDateString()}
                              </span>
                              <span>
                                Completed {task.completedAt?.toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};

export default ArchivePage;

