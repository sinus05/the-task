import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppData } from '../hooks/useAppData';
import TopicList from '../components/TopicList';
import TaskList from '../components/TaskList';
import FloatingAddButton from '../components/FloatingAddButton';
import AddTopicModal from '../components/AddTopicModal';

interface HomePageProps extends ReturnType<typeof useAppData> {}

const HomePage = (props: HomePageProps) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [showAddTopicModal, setShowAddTopicModal] = useState(false);

  const selectedTopic = selectedTopicId 
    ? props.data.topics.find(t => t.id === selectedTopicId)
    : null;

  const tasksForSelectedTopic = selectedTopicId 
    ? props.getTasksByTopic(selectedTopicId)
    : [];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h1 className="text-4xl font-bold text-dark-text">
          Welcome to <span className="text-primary-orange">The Task</span>
        </h1>
        <p className="text-dark-text-secondary text-lg">
          Organize your tasks by topics and stay productive
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-semibold text-dark-text">Topics</h2>
            <button
              onClick={() => setShowAddTopicModal(true)}
              className="btn-secondary text-sm"
            >
              + Add Topic
            </button>
          </div>
          
          <TopicList
            topics={props.data.topics}
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
            onDeleteTopic={props.deleteTopic}
            getTaskCount={props.getTasksByTopic}
          />
        </div>

        <div className="space-y-4 sm:space-y-6">
          <AnimatePresence mode="wait">
            {selectedTopic ? (
              <motion.div
                key={selectedTopic.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl sm:text-2xl font-semibold text-dark-text">
                    {selectedTopic.name}
                  </h2>
                  <span className="text-dark-text-secondary text-sm">
                    {tasksForSelectedTopic.length} task{tasksForSelectedTopic.length !== 1 ? 's' : ''}
                  </span>
                </div>
                
                <TaskList
                  tasks={tasksForSelectedTopic}
                  onCompleteTask={props.completeTask}
                  onDeleteTask={props.deleteTask}
                />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-64 text-center"
              >
                <div className="space-y-4">
                  <div className="text-6xl">📝</div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-medium text-dark-text">
                      Select a topic to view tasks
                    </h3>
                    <p className="text-dark-text-secondary">
                      Choose a topic from the left to see its tasks, or create a new topic to get started.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {selectedTopicId && (
        <FloatingAddButton
          onClick={() => {
            const title = prompt('Enter task title:');
            if (title?.trim()) {
              props.addTask(title.trim(), selectedTopicId);
            }
          }}
        />
      )}

      <AddTopicModal
        isOpen={showAddTopicModal}
        onClose={() => setShowAddTopicModal(false)}
        onAddTopic={props.addTopic}
      />
    </div>
  );
};

export default HomePage;
