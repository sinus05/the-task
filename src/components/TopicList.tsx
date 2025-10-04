import { motion, AnimatePresence } from 'framer-motion';
import { Topic, Task } from '../types';

interface TopicListProps {
  topics: Topic[];
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string) => void;
  onDeleteTopic: (topicId: string) => void;
  getTaskCount: (topicId: string) => Task[];
}

const TopicList = ({
  topics,
  selectedTopicId,
  onSelectTopic,
  onDeleteTopic,
  getTaskCount,
}: TopicListProps) => {
  if (topics.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">📂</div>
        <h3 className="text-lg font-medium text-dark-text mb-2">No topics yet</h3>
        <p className="text-dark-text-secondary">
          Create your first topic to organize your tasks
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {topics.map((topic) => {
          const taskCount = getTaskCount(topic.id).length;
          const isSelected = selectedTopicId === topic.id;
          
          return (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                card cursor-pointer transition-all duration-200
                ${isSelected 
                  ? 'ring-2 ring-primary-orange bg-dark-bg-lighter' 
                  : 'hover:bg-dark-bg-lighter'
                }
              `}
              onClick={() => onSelectTopic(topic.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-dark-text">{topic.name}</h3>
                  <p className="text-sm text-dark-text-secondary mt-1">
                    {taskCount} task{taskCount !== 1 ? 's' : ''}
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-3 h-3 bg-primary-orange rounded-full"
                    />
                  )}
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Delete "${topic.name}" and all its tasks?`)) {
                        onDeleteTopic(topic.id);
                      }
                    }}
                    className="text-dark-text-secondary hover:text-red-400 transition-colors p-1"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default TopicList;

