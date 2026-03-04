import { projects as staticProjects } from '../data/projects';

/**
 * Hook que retorna os projetos estáticos.
 */
export function useProjects() {
    return { projects: staticProjects, loading: false, error: null };
}
