import React from 'react';

import toast from 'shared/utils/toast';
import { Button, ConfirmModal } from 'shared/components';
import { useProject } from 'shared/hooks/useProject';

const ProjectBoardIssueDetailsDelete = ({ issue, modalClose }) => {
  const { deleteIssue } = useProject()
  const handleIssueDelete = async () => {
    try {
      deleteIssue(issue.id)
      modalClose();
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <ConfirmModal
      title="Are you sure you want to delete this issue?"
      message="Once you delete, it's gone for good."
      confirmText="Delete issue"
      onConfirm={handleIssueDelete}
      renderLink={modal => (
        <Button icon="trash" iconSize={19} variant="empty" onClick={modal.open} />
      )}
    />
  );
};


export default ProjectBoardIssueDetailsDelete;
