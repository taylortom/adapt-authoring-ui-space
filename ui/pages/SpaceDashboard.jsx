import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Page from '@adapt-ui/components/Page'

const missions = [
  { name: 'Artemis IV', destination: 'Lunar South Pole', progress: 87, status: 'In Transit' },
  { name: 'Kepler Deep', destination: 'Europa Orbit', progress: 34, status: 'Launched' },
  { name: 'Voyager III', destination: 'Interstellar Medium', progress: 12, status: 'Pre-Launch' },
  { name: 'Solaris Ring', destination: 'Solar Orbit L2', progress: 100, status: 'Complete' }
]

const statusColour = {
  'In Transit': 'info',
  Launched: 'warning',
  'Pre-Launch': 'default',
  Complete: 'success'
}

export default function SpaceDashboard () {
  return (
    <Page title='Mission Control'>
      <Stack spacing={2}>
        {missions.map(m => (
          <Card key={m.name} sx={{ bgcolor: 'background.paper' }}>
            <CardContent>
              <Stack direction='row' justifyContent='space-between' alignItems='center' mb={1}>
                <Typography variant='h6'>{m.name}</Typography>
                <Chip label={m.status} color={statusColour[m.status]} size='small' />
              </Stack>
              <Typography variant='body2' color='text.secondary' mb={1}>
                Destination: {m.destination}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LinearProgress
                  variant='determinate'
                  value={m.progress}
                  sx={{ flex: 1, height: 8, borderRadius: 4 }}
                />
                <Typography variant='caption'>{m.progress}%</Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Page>
  )
}
