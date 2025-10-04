import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AddTopicModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTopic: (name: string) => void;
}

const AddTopicModal = ({ isOpen, onClose, onAddTopic }: AddTopicModalProps) => {
  const [topicName, setTopicName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topicName.trim()) {
      onAddTopic(topicName.trim());
      setTopicName('');
      onClose();
    }
  };

  const handleClose = () => {
    setTopicName('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-dark-bg-light border border-dark-bg-lighter rounded-2xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-semibold text-dark-text mb-4">
              Create New Topic
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="topicName" className="block text-sm font-medium text-dark-text mb-2">
                  Topic Name
                </label>
                <input
                  id="topicName"
                  type="text"
                  value={topicName}
                  onChange={(e) => setTopicName(e.target.value)}
                  placeholder="e.g., Work, Study, Personal"
                  className="input w-full"
                  autoFocus
                />
              </div>
              
              <div className="flex space-x-3 pt-2">
                <button
                  type="submit"
                  className="btn-primary flex-1"
                  disabled={!topicName.trim()}
                >
                  Create Topic
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddTopicModal;

