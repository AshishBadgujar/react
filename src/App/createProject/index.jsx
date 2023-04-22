import React from 'react';

import { ProjectCategory, ProjectCategoryCopy } from 'shared/constants/projects';
import toast from 'shared/utils/toast';
import { Form, Breadcrumbs } from 'shared/components';

import { FormCont, FormHeading, FormElement, ActionButton } from './Styles';
import { useProject } from 'shared/hooks/useProject';



const CreateProject = () => {
    const { createProject } = useProject()
    return (
        <Form
            initialValues={Form.initialValues(_, get => ({
                name: '',
                url: '',
                category: '',
                description: '',
            }))}
            validations={{
                name: [Form.is.required(), Form.is.maxLength(100)],
                url: Form.is.url(),
                category: Form.is.required(),
            }}
            onSubmit={async (values, form) => {
                try {
                    createProject(values)
                    toast.success('Project created successfully.');
                    history.push(`/`)
                } catch (error) {
                    Form.handleAPIError(error, form);
                }
            }}
        >
            <FormCont>
                <FormElement>
                    <FormHeading>Create Project</FormHeading>

                    <Form.Field.Input name="name" label="Name" />
                    <Form.Field.Input name="url" label="URL" />
                    <Form.Field.TextEditor
                        name="description"
                        label="Description"
                        tip="Describe the project in as much detail as you'd like."
                    />
                    <Form.Field.Select name="category" label="Project Category" options={categoryOptions} />

                    <ActionButton type="submit" variant="primary" >
                        Create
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


export default CreateProject;
