import React from 'react';

import { ProjectCategory, ProjectCategoryCopy } from 'shared/constants/projects';
import toast from 'shared/utils/toast';
import { Form, Breadcrumbs, PageLoader } from 'shared/components';

import { FormCont, FormHeading, FormElement, ActionButton } from './Styles';
import { useProject } from 'shared/hooks/useProject';

const ProjectSettings = ({ project }) => {
  console.log("myproject=", project)
  const { updateProject } = useProject()

  if (Object.keys(project).length === 0) return <PageLoader />;
  return (
    <Form
      initialValues={{
        name: project.name,
        description: project.description,
        url: project.url,
        category: project.category
      }}
      validations={{
        name: [Form.is.required(), Form.is.maxLength(100)],
        url: Form.is.url(),
        category: Form.is.required(),
      }}
      onSubmit={async (values, form) => {
        try {
          updateProject(values);
          toast.success('Changes have been saved successfully.');
        } catch (error) {
          Form.handleAPIError(error, form);
        }
      }}
    >
      <FormCont>
        <FormElement>
          <Breadcrumbs items={['Projects', project.name, 'Project Details']} />
          <FormHeading>Project Details</FormHeading>

          <Form.Field.Input name="name" label="Name" />
          <Form.Field.Input name="url" label="URL" />
          <Form.Field.TextEditor
            name="description"
            label="Description"
            tip="Describe the project in as much detail as you'd like."
          />
          <Form.Field.Select name="category" label="Project Category" options={categoryOptions} />

          <ActionButton type="submit" variant="primary" >
            Save changes
          </ActionButton>
        </FormElement>
      </FormCont>
    </Form>
  );
};

const categoryOptions = Object.values(ProjectCategory).map(category => ({
  value: category,
  label: ProjectCategoryCopy[category],
}));


export default ProjectSettings;
