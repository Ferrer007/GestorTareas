import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TaskItem from './TaskItem';

describe('Pruebas en <TaskItem />', () => {

  const mockTask = {
    id: '123',
    title: 'Aprender Vitest',
    status: 'pending'
  };

  it('Debe renderizar el título de la tarea correctamente', () => {

    render(<TaskItem task={mockTask} />);

    expect(screen.getByText('Aprender Vitest')).toBeInTheDocument();

  });

});