import { Route, Switch, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import CoverPage from '@/pages/Cover';
import TOCPage from '@/pages/TOC';
import ChapterPage from '@/pages/Chapter';
import EnglishPage from '@/pages/English';
import EnglishTopicPage from '@/pages/EnglishTopic';
import ReasoningPage from '@/pages/Reasoning';
import ReasoningTopicPage from '@/pages/ReasoningTopic';
import MockTestPage from '@/pages/MockTest';
import QuestionGeneratorPage from '@/pages/QuestionGenerator';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={CoverPage} />
      <Route path="/toc" component={TOCPage} />
      <Route path="/chapter/:id" component={ChapterPage} />
      <Route path="/english" component={EnglishPage} />
      <Route path="/english/:id" component={EnglishTopicPage} />
      <Route path="/reasoning" component={ReasoningPage} />
      <Route path="/reasoning/:id" component={ReasoningTopicPage} />
      <Route path="/mock-test" component={MockTestPage} />
      <Route path="/question-generator" component={QuestionGeneratorPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
